import { domain, pages, email, nav, benefits, equipment, faqs } from './content.mjs';
import { types, labels } from './fields.js';
import { SourcingDemo } from './sourcing.jsx';
export { domain, pages };

const endpoint = process.env.QUOTE_ENDPOINT || '';
const siteKey = process.env.TURNSTILE_SITE_KEY || '';
if (Boolean(endpoint) !== Boolean(siteKey) || (endpoint && new URL(endpoint).protocol !== 'https:')) {
  throw new Error('Set both an HTTPS QUOTE_ENDPOINT and the public TURNSTILE_SITE_KEY, or neither.');
}
const mail = subject => 'mailto:' + email + '?subject=' + encodeURIComponent(subject);
const paths = {
  arrow:'M3 12h17m-7-7 7 7-7 7', diagonal:'M5 19 19 5M6 5h13v13',
  mail:'M2 5h20v14H2zM2 6l10 7 10-7', menu:'M2 6h20M2 12h20M2 18h20',
  check:'M4 12l5 5L20 6', plus:'M4 12h16M12 4v16',
  sources:'M9 2h6v5H9zM2 16h6v6H2zM16 16h6v6h-6zM12 7v4M5 16v-5h14v5',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2',
  compare:'M3 3h13v18H3zM19 6h2v15h-2M6.5 8h6m-6 4h6m-6 4h4',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  maple:'M12 1 9.7 5.7 7.5 4.5 8.5 11 5 7.8 4.4 9.6 1 8.9 2.2 12.7 0.8 13.4 7.2 18.1 6.5 20.1 11.6 19.4 11.4 23 12.6 23 12.4 19.4 17.5 20.1 16.8 18.1 23.2 13.4 21.8 12.7 23 8.9 19.6 9.6 19 7.8 15.5 11 16.5 4.5 14.3 5.7Z'
};
function Icon({name, size=20}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={size>25?1.5:1.8} strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
function Brand() {
  return <a href="/" className="brand"><img src="/favicon.svg" width="48" height="48" alt=""/><span>Fluxera <small>ENERGY</small></span></a>;
}
function Button({href='/#quote',children='Request a quote',outline=false}) {
  return <a className={'btn'+(outline?' outline-btn':'')} href={href}>{outline&&<Icon name="mail"/>}{children}{!outline&&<Icon name="arrow"/>}</a>;
}
function Links() {
  return nav.map(([text,id])=><a key={id} href={'/#'+id}>{text}</a>);
}
function Header() {
  return <><a className="skip" href="#main">Skip to content</a><header><div className="wrap flex items-center">
    <Brand/><nav aria-label="Main" className="desktop"><Links/></nav><Button/>
    <details className="mobile-menu"><summary aria-label="Menu"><Icon name="menu" size={24}/></summary><nav aria-label="Mobile"><Links/></nav></details>
  </div></header></>;
}
function Footer() {
  return <footer id="contact"><div className="wrap">
    <div className="foot"><Brand/><span>Based in Vancouver, serving projects across Canada</span><a href={'mailto:'+email}><Icon name="mail"/>{email}</a></div>
    <div className="foot meta"><span>© {new Date().getUTCFullYear()} Fluxera Energy</span><a href="/#about">About us</a><a href="/privacy/">Privacy policy</a></div>
  </div></footer>;
}
function Hero() {
  return <>
    <section className="hero">
      {['transformer','switchgear','breaker'].map((file,index)=>
        <picture key={file} hidden={index!==0} data-label={equipment[index][0]} data-product={types[index]}>
          <source media="(max-width: 760px)" srcSet={'/assets/'+file+'-mobile.webp'}/>
          <img src={'/assets/'+file+'.webp'} alt="" width="1881" height="836" loading={index?'lazy':'eager'} fetchPriority={index?'low':'high'}/>
        </picture>)}
      <div className="wrap">
        <p className="tag"><Icon name="maple" size={21}/>Sourcing across Canada</p>
        <h1>Get the electrical <br/>equipment your <br/><span>project needs.</span></h1>
        <p className="intro">We help electrical contractors, EPCs and developers find transformers, switchgear and circuit breakers. Send us your specs and required delivery date.</p>
        <div className="actions"><Button/><Button href={mail('Equipment specifications for a quote')} outline>Email your specs</Button></div>
        <ul className="specs" aria-label="Equipment options">{['New','Surplus','Refurbished'].map(option=><li key={option}><Icon name="check"/>{option}</li>)}</ul>
      </div>
      <div className="gallery" role="group" aria-label="Browse equipment" hidden>
        <button type="button" aria-label="Previous equipment"><Icon name="arrow"/></button>
        <div aria-live="polite" aria-atomic="true">
          <span className="count">01 / 03</span>
          <a href="/#quote" data-type={types[0]}><span>{equipment[0][0]}</span><Icon name="diagonal" size={16}/></a>
        </div>
        <button type="button" aria-label="Next equipment"><Icon name="arrow"/></button>
      </div>
    </section>
    <section className="wrap benefits" aria-label="Why Fluxera">{benefits.map(([icon,title,copy])=>
      <div key={icon}><Icon name={icon} size={35}/><div><h2>{title}</h2><p>{copy}</p>{icon==='compare'&&<a className="sample-shortcut" href="/#process" hidden>See two sample offers <Icon name="diagonal" size={15}/></a>}</div></div>)}</section>
  </>;
}
function Products() {
  return <section id="products" className="band"><div className="wrap">
    <h2>What we source</h2>
    <div className="products">{equipment.map(([title,copy],i)=>
      <a key={title} href="/#quote" data-type={types[i]}>
        <div className="product-stage"><div className="product-image"><img width="1440" height="480" loading="lazy" alt="" src="/assets/equipment.webp" style={{transform:'translateX(-'+i*100/3+'%)'}}/></div></div>
        <h3>{title}</h3><p>{copy}</p><span>Request a quote <Icon name="arrow" size={17}/></span>
      </a>)}</div>
    <p className="other">Looking for other electrical equipment? <a href="/#quote" data-type="Other">Send us your requirements <Icon name="diagonal" size={15}/></a></p>
  </div></section>;
}
function Field({name,options,required,children,...props}) {
  const args={name,id:name,required,...props};
  return <div><label htmlFor={name}>{labels[name]}{required && ' *'}</label>
    {options?<select {...args}>{options.map(item=><option key={item}>{item}</option>)}</select>:<input maxLength="140" {...args}/>}{children}</div>;
}
function Quote() {
  return <section id="quote" className="band navy"><div className="wrap split">
    <div><p className="tag">Project enquiries</p><h2>Request a quote</h2>
      <p>Have a spec sheet or single-line diagram? Send it with your request and skip the technical fields.</p>
      <a className="email" href={mail('Request for quotation')}><Icon name="mail"/>{email}</a></div>
    <form id="rfq" method="post" encType="multipart/form-data" data-endpoint={endpoint} hidden>
      <p className="fine">* Required fields</p>
      <fieldset><legend>Project details</legend><div className="fields">
        <Field name="equipment" options={types} required/>
        <Field name="stage" options={['Not sure','Budgeting','Tendering','Awarded','Urgent replacement']}/>
        <Field name="location" required placeholder="e.g. Halifax, NS"/>
        <Field name="needed" type="date" required><label className="tbd"><input type="checkbox" id="tbd"/>To be confirmed</label></Field>
        <Field name="quoteBy" type="date"/>
        <Field name="quantity" type="number" min="1" max="99999" placeholder="Units"/>
      </div></fieldset>
      <details id="technical"><summary>Equipment details (optional)<Icon name="plus"/></summary>
        <div className="fields">
          <Field name="condition" options={['Not specified','New only','New or surplus','New or refurbished','New, surplus or refurbished']}/>
          <Field name="lead" placeholder="e.g. 24 weeks"/>
          <Field name="transformerType" list="transformer-types" placeholder="Select or describe">
            <datalist id="transformer-types">{['Pad-mounted','Dry-type','Other distribution transformer'].map(type=><option key={type} value={type}/>)}</datalist>
          </Field>
          <Field name="phase" options={['Not specified','Single-phase','Three-phase']}/>
          <Field name="kva" inputMode="decimal" placeholder="e.g. 1,500"/>
          <Field name="primary" placeholder="e.g. 25 kV"/>
          <Field name="secondary" placeholder="e.g. 600Y/347 V"/>
          <Field name="voltage"/><Field name="current"/><Field name="model"/>
        </div>
      </details>
      <div><label htmlFor="notes">Notes</label><textarea id="notes" name="notes" rows="3" maxLength="2000" placeholder="Project requirements or special instructions"></textarea></div>
      {endpoint?<div><label htmlFor="spec">Spec sheet or drawing (PDF, up to 5 MB)</label><input id="spec" name="spec" type="file" accept="application/pdf,.pdf"/></div>:
      <p className="fine notice">This form prepares an email draft. Attach your PDF in your email app and press Send there to complete your request.</p>}
      <fieldset><legend>Contact details</legend><div className="fields">
        <Field name="name" required autoComplete="name"/><Field name="company" required autoComplete="organization"/>
        <Field name="email" required type="email" autoComplete="email"/><Field name="phone" type="tel" autoComplete="tel"/>
      </div></fieldset>
      <p className="fine">We may share relevant specifications with suppliers to obtain pricing. Please remove confidential details you can’t share. <a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></p>
      <div hidden><label>Leave blank<input name="website" tabIndex="-1" autoComplete="off"/></label></div>
      {endpoint&&<div className="cf-turnstile" data-sitekey={siteKey} data-action="quote" data-size="compact"/>}
      <button className="btn" type="submit">{endpoint?'Send request':'Open email draft'}<Icon name="arrow"/></button>
      <div role="status" tabIndex="-1" id="status"></div>
      <div hidden id="draft"><label htmlFor="copy">Copy your request if your email app didn’t open</label><textarea id="copy" rows="6" readOnly/></div>
    </form>
    <noscript>Email your name, company, site location, required date and specifications to <a href={'mailto:'+email}>{email}</a>.</noscript>
  </div></section>;
}
function Home() {
  return <><Hero/><SourcingDemo/><Products/><Quote/>
    <section id="about" className="band wrap about">
      <img width="1200" height="800" loading="lazy" src="/assets/vancouver.webp" alt="Illustration of Vancouver’s waterfront, mountains and power lines"/>
      <div>
        <p className="tag"><Icon name="pin" size={18}/>Vancouver, Canada</p>
        <h2>About Fluxera</h2>
        <p>One late transformer can push back an entire project. Based in Vancouver, Fluxera Energy helps teams across Canada find alternatives when their usual suppliers can’t meet the schedule.</p>
        <p>Our founder is a Professional Engineer with experience in infrastructure delivery, procurement and contractor management.</p>
        <p>Tell us what’s holding up your project. We’ll ask suppliers what they can deliver, when it can reach your site and where an offer differs from your spec.</p>
        <a className="email" href={mail('Talk to Fluxera Energy')}>Talk to us <Icon name="diagonal" size={17}/></a>
      </div>
    </section>
    <section id="manufacturers" className="mist band"><div className="wrap split">
      <div><p className="tag">For manufacturers</p><h2>Reach buyers across Canada</h2></div>
      <div><p>Looking for a Canadian sales channel for transformers, switchgear or circuit breakers? Send us your catalogue, Canadian certification details, manufacturing capabilities and current lead times.</p>
      <Button href={mail('Manufacturer representation in Canada')}>Discuss representation</Button></div>
    </div></section>
    <section className="band wrap split faq"><h2>Common questions</h2><div>{faqs.map(([q,a])=>
      <details key={q}><summary>{q}<Icon name="plus"/></summary><p>{a}</p></details>)}</div></section>
  </>;
}
function Privacy() {
  return <article className="wrap band policy"><h1>Privacy policy</h1>
    <h2>What we collect</h2><p>When you contact Fluxera Energy, we receive the contact and company details, project location, dates, equipment specifications, notes and files you choose to send. An email draft stays with you until you send it.</p>
    <h2>How we use your information</h2><p>We use it to respond, check availability, obtain quotes and follow up on your enquiry. We may share relevant project details and specifications with prospective suppliers for this purpose. Only send files you have permission to share.</p>
    <h2>Service providers</h2><p>Our hosting and email providers may process technical data such as IP addresses or handle messages outside Canada, where local laws apply. {endpoint&&'Online submissions use Cloudflare for form processing and spam protection and Resend for email delivery, including attachments.'}</p>
    <h2>Retention and contact</h2><p>We keep enquiry records as needed to handle the request, maintain business records and meet legal obligations. For access, correction, deletion or questions about your information, contact <a href={'mailto:'+email}>{email}</a>.</p>
    <a href="/#quote">Return to the quote form</a></article>;
}
export function Site({page}) {
  const home=page.path==='/';
  return <html lang="en-CA"><head>
    <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>{page.title}</title><meta name="description" content={page.description}/>
    {page.noindex?<meta name="robots" content="noindex"/>:<link rel="canonical" href={domain+page.path}/>}
    {page.redirect&&<meta httpEquiv="refresh" content={'0;url='+page.redirect}/>}
    <meta property="og:type" content="website"/><meta property="og:url" content={domain+page.path}/>
    <meta property="og:title" content={page.title}/><meta property="og:description" content={page.description}/>
    <meta property="og:image" content={domain+'/assets/share.jpg'}/><meta property="og:image:alt" content="Fluxera Energy sources transformers, switchgear and circuit breakers for projects across Canada"/>
    <meta name="twitter:card" content="summary_large_image"/><link rel="icon" href="/favicon.svg"/>
    <link rel="preload" as="font" href="/assets/inter.woff2" type="font/woff2" crossOrigin="anonymous"/>
    <link rel="stylesheet" href="/assets/site.css"/><script type="module" src="/assets/site.js"/>
  </head><body>{page.redirect?<a href={page.redirect}>Continue to Fluxera Energy</a>:<>
    <Header/><main id="main">{home?<Home/>:page.path==='/privacy/'?<Privacy/>:
      <div className="wrap band policy"><h1>Page not found</h1><a href="/">Return to Fluxera Energy</a></div>}</main><Footer/></>}
  </body></html>;
}
