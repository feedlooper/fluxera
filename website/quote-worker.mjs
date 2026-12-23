// A separate Cloudflare Worker. No secrets or server code are copied to dist.
import { labels, types, limit } from './fields.js';
import { email, domain } from './content.mjs';

const allowed = [domain, 'https://www.fluxeraenergy.ca'];
function encodePDF(bytes) {
  if (bytes.toBase64) return bytes.toBase64();
  // Older runtimes, including Node 22. Chunks must be a multiple of three bytes.
  let encoded = '';
  for (let i=0; i<bytes.length; i+=24576)
    encoded += btoa(String.fromCharCode(...bytes.subarray(i,i+24576)));
  return encoded;
}
const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);

export async function handleQuote(req, env, send=fetch) {
  const origin = req.headers.get('origin');
  if (!allowed.includes(origin)) return new Response(null,{status:403});
  const headers = {
    'Access-Control-Allow-Origin':origin, 'Access-Control-Allow-Methods':'POST, OPTIONS',
    'Access-Control-Allow-Headers':'Content-Type', 'Vary':'Origin', 'Cache-Control':'no-store'
  };
  const reply = (status,body) => Response.json(body,{status,headers});
  const reject = (status,error) => reply(status,{error});
  if (req.method === 'OPTIONS') return new Response(null,{status:204,headers});
  if (req.method !== 'POST') return reject(405,'POST required.');
  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET) return reject(503,'Online requests are unavailable.');
  const length = Number(req.headers.get('content-length'));
  if (!length || length > limit+65536) return reject(413,'Please send at most one PDF up to 5 MB.');
  if (!req.headers.get('content-type')?.startsWith('multipart/form-data;')) return reject(400,'Invalid request format.');
  const data = await req.formData().catch(()=>null);
  if (!data || data.get('website')) return reject(400,'Unable to process this request.');
  const info = {};
  for (const [key,value] of data) {
    if (typeof value !== 'string' && key !== 'spec') return reject(400,'Unexpected upload.');
    if (!Object.hasOwn(labels,key)) continue;
    if (value.length > (key==='notes'?2000:140) || (key!=='notes' && /[\r\n]/.test(value))) {
      return reject(400,'Check the length and formatting of your fields.');
    }
    if (value.trim()) info[key] = value.trim();
  }
  if (!info.name || !info.company || !info.location || !types.includes(info.equipment)
      || !/^[^\s,;<>@]+@[^\s,;<>@]+\.[^\s,;<>@]+$/.test(info.email || '')
      || !validDate(info.needed)
      || (info.quoteBy && !validDate(info.quoteBy))
      || (info.quantity && !/^[1-9]\d{0,4}$/.test(info.quantity))) {
    return reject(400,'Check the required fields, email address, dates and quantity.');
  }
  const file = data.get('spec');
  const invalidFile = () => reject(400,'Choose a valid PDF up to 5 MB or remove the attachment.');
  if (data.getAll('spec').length > 1 || typeof file === 'string') return invalidFile();
  let attachment;
  if (file && (file.name || file.size)) {
    if (file.size > limit) return reject(413,'Your PDF must be 5 MB or smaller.');
    if (!file.size || !/\.pdf$/i.test(file.name) || file.type !== 'application/pdf') return invalidFile();
    const decoder = new TextDecoder();
    attachment = new Uint8Array(await file.arrayBuffer());
    if (decoder.decode(attachment.subarray(0,5)) !== '%PDF-' ||
        !decoder.decode(attachment.subarray(-1024)).includes('%%EOF')) return invalidFile();
  }
  const token = data.get('cf-turnstile-response');
  const failedCheck = () => reject(403,'The spam check failed or expired. Please complete it and try again.');
  if (!token || token.length > 2048) return failedCheck();
  try {
    const verification = await send('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
      method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:token}),
      signal:AbortSignal.timeout(7000)
    });
    if (!verification.ok) return failedCheck();
    const check = await verification.json();
    if (check.success !== true || check.hostname !== new URL(origin).hostname || check.action !== 'quote') return failedCheck();
    const text = Object.entries(labels).filter(([key])=>info[key])
      .map(([key,label])=>label+': '+info[key]).join('\n');
    const result = await send('https://api.resend.com/emails',{
      method:'POST',signal:AbortSignal.timeout(15000),
      headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({
        from:'Fluxera RFQs <quotes@rfq.fluxeraenergy.ca>', to:[email], reply_to:info.email,
        subject:'Quote request for '+info.equipment, text,
        attachments:attachment ? [{filename:'specifications.pdf', content:encodePDF(attachment)}] : undefined
      })
    });
    if (result.ok) {
      const receipt = await result.json();
      if (typeof receipt.id==='string' && receipt.id.trim() && !receipt.error) return reply(200,{accepted:true,id:receipt.id});
    }
  } catch {
    // Never log a submitted specification, credential, or provider response.
  }
  return reject(502,'Email acceptance could not be confirmed.');
}
export default {fetch:(req,env)=>handleQuote(req,env)};
