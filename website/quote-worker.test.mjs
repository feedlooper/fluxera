import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleQuote } from './quote-worker.mjs';
import { limit } from './fields.js';

const env = { RESEND_API_KEY:'test', TURNSTILE_SECRET:'test' };
const good = {name:'Test',company:'Example',location:'Edmonton, AB',equipment:'Transformer',
  needed:'2027-05-01',email:'test@example.org','cf-turnstile-response':'token'};
const verified = {hostname:'fluxeraenergy.ca',action:'quote',success:true};
const pdf = new File(['%PDF-1.7\nTest fixture\n%%EOF'],'project.pdf',{type:'application/pdf'});
async function request(fields,origin='https://fluxeraenergy.ca') {
  const body = new FormData();
  for(const [key,value] of Object.entries({...good,...fields})) body.append(key,value);
  const req = new Request('https://worker.example',{method:'POST',body,headers:{origin}});
  req.headers.set('Content-Length',(await req.clone().arrayBuffer()).byteLength);
  return req;
}
test('one PDF, fixed recipient, pricing date and structured electrical fields',async()=>{
  const req = await request({spec:pdf,lead:'24 weeks',transformerType:'Dry-type',phase:'Single-phase',primary:'25 kV',quoteBy:'2027-01-02'});
  let message;
  const response = await handleQuote(req,env,async(url,options)=>{
    if (url.includes('siteverify')) return Response.json(verified);
    message = JSON.parse(options.body);
    return Response.json({id:'accepted-test'});
  });
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{accepted:true,id:'accepted-test'});
  assert.equal(message.from,'Fluxera RFQs <quotes@rfq.fluxeraenergy.ca>');
  assert.deepEqual(message.to,['hello@fluxeraenergy.ca']);
  assert.equal(message.reply_to,good.email);
  assert.match(message.text,/Transformer type: Dry-type/);
  assert.match(message.text,/Phase: Single-phase/);
  assert.match(message.text,/Primary voltage: 25 kV/);
  assert.match(message.text,/Quote needed by: 2027-01-02/);
  assert.match(message.text,/Quoted lead time: 24 weeks/);
  assert.equal(Buffer.from(message.attachments[0].content,'base64').toString(),await pdf.text());
});
test('a PDF at the size limit preserves every byte',async()=>{
  const raw = new Uint8Array(limit).fill(0xff);
  raw.set(new TextEncoder().encode('%PDF-1.7\n'));
  raw.set(new TextEncoder().encode('%%EOF'),limit-5);
  const spec = new File([raw],'example.pdf',{type:'application/pdf'});
  let mail;
  const res = await handleQuote(await request({spec}),env,async(url,opts)=>{
    if (url.includes('siteverify')) return Response.json(verified);
    mail = JSON.parse(opts.body);
    return Response.json({id:'large-fixture'});
  });
  assert.equal(res.status,200);
  assert.equal(mail.attachments[0].filename,'specifications.pdf');
  assert.ok(Buffer.from(mail.attachments[0].content,'base64').equals(raw));
});
test('malformed and spam requests never reach the provider', async()=>{
  let calls=0;
  for (const fields of [{company:' '},{email:'bad'},{website:'bot'},{needed:'2027-02-31'},{needed:'To be confirmed'},{needed:''},
    {quantity:'0'},{'cf-turnstile-response':''},{spec:new File(['invalid'],'fake.pdf',{type:'application/pdf'})},
    {spec:new File(['text'],'bad.txt')},{spec:new File([new Uint8Array(limit+1)],'huge.pdf',{type:'application/pdf'})}]) {
    const response = await handleQuote(await request(fields),env,async()=>{calls++});
    assert.ok([400,403,413].includes(response.status));
  }
  assert.equal(calls,0);
  assert.equal((await handleQuote(await request({},'https://example.org'),env)).status,403);
  assert.equal((await handleQuote(await request({},'http://localhost:4186'),env)).status,403);
  assert.equal((await handleQuote(await request({}),{})).status,503);
});
test('the required fields alone work without a PDF or lead time', async()=>{
  let mail;
  const response = await handleQuote(await request({}),env,async(url,options)=>{
    if (url.includes('siteverify')) return Response.json(verified);
    mail = JSON.parse(options.body);
    return Response.json({id:'minimal-fixture'});
  });
  assert.equal(response.status,200);
  assert.equal(mail.attachments,undefined);
  assert.match(mail.text,/Needed on site: 2027-05-01/);
  assert.doesNotMatch(mail.text,/Quoted lead time/);
});
test('invalid challenge, hostname or action blocks mail',async()=>{
  for (const bad of [{success:false},{hostname:'example.org'},{action:'different'}]) {
    let calls=0;
    const result = await handleQuote(await request({}),env,async()=>{
      calls++;return Response.json({...verified,...bad});
    });
    assert.equal(result.status,403);
    assert.equal(calls,1);
  }
});
test('fails closed on provider error, missing id or timeout',async()=>{
  for (const response of [Response.json({id:'error'},{status:500}),Response.json({id:' '}),Response.json({id:'123',error:'failed'}),Response.json({}),null]) {
    const result=await handleQuote(await request({}),env,async url=>{
      if(url.includes('siteverify'))return Response.json(verified);
      if(!response)throw new Error('timeout');
      return response;
    });
    assert.equal(result.status,502);
    assert.equal((await result.json()).accepted,undefined);
  }
});
