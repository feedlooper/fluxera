import { domain, pages, nav, consultation, sectors, steps, faqs, capabilities } from './content.mjs';
export { domain, pages };

const formId = process.env.FORMSPREE_FORM_ID ?? '';
const previewEndpoint = process.env.FLUXERA_LOCAL_FORM_TEST === '1' ? '/__test-enquiry' : '';
if (formId && !/^[a-z0-9]+$/i.test(formId)) throw new Error('FORMSPREE_FORM_ID must be a form ID.');
const formTarget = previewEndpoint || (formId ? 'https://formspree.io/f/' + formId : '');

const symbols = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', external:'M6 18 18 6M8 6h10v10',
  bolt:'m13 2-9 12h7l-1 8 10-12h-7l1-8Z', pin:'M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0ZM12 10h.01',
  plug:'M9 3v5m6-5v5M7 8h10v3a5 5 0 0 1-10 0V8Zm5 8v5',
  building:'M3 21h18M5 21V4h10v17m0-12h4v12M8 8h.01M12 8h.01M8 12h.01M12 12h.01M8 16h.01M12 16h.01',
  work:'M3 7h18v13H3zM8 7V4h8v3M3 12c6 2 12 2 18 0m-9 0v3',
  fleet:'M3 16V6h12v10m0-7h4l3 4v3h-2m-5 0h1m-8 0h7m-12 0h1m4 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  discover:'M16 16l4 4M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  gauge:'M4 18a9 9 0 1 1 16 0H4Zm8-2 4-5M7 11h.01M12 8h.01',
  plan:'M7 3h10l3 3v15H4V3h3Zm1 7h8m-8 4h8m-8 4h5',
  support:'M3 14h4v5H4c-.6 0-1-.4-1-1v-5a9 9 0 0 1 18 0v5c0 .6-.4 1-1 1h-3v-5h4m-4 5c0 2-2 3-5 3',
  check:'m5 12 4 4L19 6', menu:'M4 7h16M4 12h16M4 17h16', plus:'M12 5v14M5 12h14', chevron:'m6 9 6 6 6-6',
};

function Icon({ name, size=22 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={symbols[name]}/></svg>;
}
function Brand() {
  return <a className="brand" href="/" aria-label="Fluxera Energy home"><img src="/favicon.svg" width="36" height="36" alt="" /><span>Fluxera<small>ENERGY</small></span></a>;
}
function Button({ href=consultation, children, variant='primary' }) {
  return <a className={'button button-' + variant} href={href}>{children}<Icon name="arrow" size={17}/></a>;
}
function MenuLinks({ path }) {
  return nav.map(([label, href]) => <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>);
}
function Header({ path }) {
  return <><a className="skip" href="#main">Skip to content</a><header className="header">
    <div className="shell header-inner"><Brand/><nav className="desktop-menu" aria-label="Main navigation"><MenuLinks path={path}/></nav>
      <div className="desktop-cta"><Button>Discuss Your Project</Button></div>
      <details className="mobile-menu"><summary><Icon name="menu"/> Menu</summary><nav aria-label="Main navigation"><MenuLinks path={path}/><Button>Discuss Your Project</Button></nav></details>
    </div></header></>;
}
function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer-grid"><div><Brand/><p>EV charging and building electrification<br/> for Metro Vancouver and the Lower Mainland.</p></div><nav aria-label="Footer navigation"><MenuLinks/><a href="/privacy/">Privacy Policy</a></nav><div><Button>Discuss Your Project</Button></div></div>
    <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} Fluxera Energy</span><span><Icon name="pin" size={15}/> Vancouver, British Columbia</span></div>
  </div></footer>;
}
function Eyebrow({ children }) { return <p className="eyebrow"><span/>{children}</p>; }
function SectionTitle({ tag, title, children }) { return <div className="section-title"><Eyebrow>{tag}</Eyebrow><h2>{title}</h2>{children && <p>{children}</p>}</div>; }
function Tiles({ data }) {
  return <div className="tile-grid">{data.map(([icon, title, copy]) => <article className="tile" key={title}><span className="icon-tile"><Icon name={icon}/></span><h3>{title}</h3><p>{copy}</p></article>)}</div>;
}
function Process() {
  return <section className="section process"><div className="shell"><SectionTitle tag="Project delivery" title="From concept to commissioning.">Five steps give your team clear decisions and a single point of coordination.</SectionTitle>
    <ol className="steps">{steps.map(([icon, title, copy], i) => <li key={title}><div className="step-top"><span className="icon-tile"><Icon name={icon}/></span><span className="step-no">0{i + 1}</span></div><h3>{title}</h3><p>{copy}</p></li>)}</ol>
  </div></section>;
}
function FAQs() {
  return <section className="section"><div className="shell split faq"><SectionTitle tag="FAQ" title="Common questions">What property teams ask when they start planning EV charging.</SectionTitle>
    <div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="plus" size={19}/></summary><p>{answer}</p></details>)}</div>
  </div></section>;
}
function Field({ label, name, options, wide, ...attrs }) {
  return <label className={wide ? 'field wide' : 'field'}><span>{label}{attrs.required && <span className="required"> *</span>}</span>
    {options ? <select name={name} defaultValue=""><option value="">Select an option</option>{options.map(option => <option key={option}>{option}</option>)}</select> :
     name === 'requirements' ? <textarea name={name} rows="4" maxLength="2500" placeholder="Tell us what you’re planning or what you’d like help with."/> :
     <input name={name} {...attrs}/>}</label>;
}
function Enquiry() {
  return <div className="form-panel"><h2>Tell us about your project</h2><p>Only your name and email are required.</p>
    {!formTarget && <p className="form-notice">Online enquiries are currently unavailable.</p>}
    <form method="post" action={formTarget || undefined} data-enquiry="" aria-label="Project enquiry">
      <fieldset disabled={!formTarget}>
        <div className="form-grid">
          <Field label="Name" name="name" autoComplete="name" maxLength="120" required/>
          <Field label="Company or strata" name="company" autoComplete="organization" maxLength="160"/>
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength="254" required/>
          <Field label="Phone" name="phone" type="tel" autoComplete="tel" maxLength="32"/>
          <Field label="Service of interest" name="service-interest" options={['Fluxera EV','Fluxera Capacity','Fluxera Optimize','Not sure yet']}/>
          <Field label="Property type" name="property-type" options={['Strata or condo','Rental apartment','Office or workplace','Retail or hospitality','Fleet or depot','Development','Other']}/>
          <Field label="Property location" name="property-location" placeholder="City or neighbourhood" maxLength="160"/>
          <Field label="Number of parking spaces" name="parking-spaces" type="number" min="1" step="1"/>
          <Field label="Anticipated timeline" name="timeline" options={['As soon as possible','Within 3 months','3 to 6 months','6 to 12 months','More than 12 months','Exploring options']}/>
          <Field label="Project requirements" name="requirements" wide/>
        </div>
        <div hidden><label>Leave this field empty<input name="_gotcha" tabIndex="-1" autoComplete="off"/></label></div>
        <p className="form-small">We use your details to respond to your enquiry and discuss your project. Use this form to contact Fluxera’s privacy lead. See our <a href="/privacy/">Privacy Policy</a>.</p>
        <button className="button button-primary" type="submit"><span>Send Project Enquiry</span><Icon name="arrow" size={17}/></button>
        <p role="alert" className="form-error" hidden>We couldn’t send your enquiry. Your details are still here. Please try again.</p>
      </fieldset>
    </form>
    <div data-confirmation="" className="confirmation" tabIndex="-1" hidden><span className="icon-tile"><Icon name="check"/></span><h3>Enquiry received.</h3><p>Thank you. Fluxera will follow up using the email address you provided.</p></div>
  </div>;
}
function ContactSection({ page=false }) {
  const Heading = page ? 'h1' : 'h2';
  return <section id="enquiry" className="section contact-band"><div className="shell split contact-layout"><div className="contact-intro"><Eyebrow>Project enquiries</Eyebrow><Heading>Discuss your project.</Heading><p>Whether you’re responding to your first resident request or planning a larger rollout, tell us where you are today. We’ll talk through your options and the next step.</p>
    <div className="contact-note"><Icon name="check"/><span><strong>Free initial consultation.</strong> Site visits, detailed assessments and engineering work are scoped separately.</span></div>
    <div className="contact-note"><Icon name="pin"/><span>Serving Metro Vancouver and the Lower Mainland, BC.</span></div>
  </div><Enquiry/></div></section>;
}
function Home() {
  return <>
    <section className="hero"><div className="shell hero-layout">
      <div className="hero-content"><Eyebrow>Building electrification · Metro Vancouver</Eyebrow><h1>Electrification.<br/><em>Simplified.</em></h1>
        <p className="hero-description">Turnkey EV charging for strata, commercial properties and fleets. We coordinate everything from the first site review to equipment, installation and handover.</p>
        <div className="actions"><Button>Discuss Your Project</Button><Button variant="link" href="#solutions">Explore Our Solutions</Button></div>
      </div>
      <figure className="hero-visual">
        <img className="hero-image" src="/assets/hero.webp" srcSet="/assets/hero-small.webp 768w, /assets/hero.webp 1536w" sizes="(max-width: 700px) 92vw, (max-width: 1350px) 48vw, 680px" width="1536" height="1024" alt="" fetchPriority="high"/>
        <figcaption><span>Commercial & multifamily charging</span><span>Illustration</span></figcaption>
      </figure>
    </div></section>
    <section className="section services" id="solutions"><div className="shell">
      <SectionTitle tag="Our solutions" title="Start with what your building needs."/>
      <div className="offer-grid">
        <article className="offer offer-primary"><div>
          <Eyebrow>Turnkey project delivery</Eyebrow><h3>Fluxera EV</h3><p>Get charging off the agenda and into the ground. We coordinate feasibility, charger selection, licensed installers, incentives and ongoing support.</p>
          <Button href="/ev-charging/" variant="outline">Explore EV Charging</Button>
        </div><img src="/assets/charging.webp" width="990" height="742" alt="" loading="lazy"/></article>
        <div className="offer-secondary">
          <article className="offer offer-line"><Eyebrow>Electrical capacity planning</Eyebrow><h3>Fluxera Capacity</h3><p>Before adding chargers, heat pumps or equipment, find out what your electrical service can support and when an upgrade is needed.</p><Button variant="link" href="/building-electrification/#capacity">Explore Capacity</Button></article>
          <article className="offer offer-line"><Eyebrow>Building energy performance</Eyebrow><h3>Fluxera Optimize</h3><p>Explore what’s driving peak demand and where monitoring or changes to how you run equipment could help.</p><Button variant="link" href="/building-electrification/#optimize">Explore Optimize</Button></article>
        </div>
      </div>
    </div></section>
    <section className="section soft"><div className="shell"><SectionTitle tag="Who we serve" title="Charging that fits your property.">For strata councils, property managers, owners and operators across Metro Vancouver and the Lower Mainland.</SectionTitle><Tiles data={sectors}/></div></section>
    <section className="section"><div className="shell split challenge"><SectionTitle tag="Why Fluxera" title="One point of coordination.">We bring engineering-led project management to charger selection, procurement and coordination with qualified installers.</SectionTitle>
      <div className="outcome-list"><article><Icon name="gauge"/><div><h3>Work with the capacity you have</h3><p>Find out what your building can support and whether load management or a phased rollout makes sense.</p></div></article><article><Icon name="plan"/><div><h3>Understand the cost before you commit</h3><p>Compare hardware, installation, network fees and ongoing costs with a scope your stakeholders can review.</p></div></article><article><Icon name="plug"/><div><h3>Plan for demand to grow</h3><p>Start with the stalls you need now and account for future users when choosing equipment and a charging network.</p></div></article></div>
    </div></section>
    <Process/><FAQs/><ContactSection/>
  </>;
}
function PageHero({ tag, title, children, image, cta, href }) {
  return <section className={'inner-hero' + (image ? ' with-photo' : '')}><div className="shell">
    <div className="inner-copy"><Eyebrow>{tag}</Eyebrow><h1>{title}</h1><p>{children}</p>{cta && <Button href={href}>{cta}</Button>}</div>
    {image && <img className="inner-photo" src={'/assets/' + image} width="990" height="700" alt="" fetchPriority="high"/>}
  </div></section>;
}
function CtaBand({ title='Ready to talk through your project?', children='Tell us about the property and what you want to achieve. We’ll help you identify the first step.' }) {
  return <section className="section cta-band"><div className="shell"><div><h2>{title}</h2><p>{children}</p></div><Button>Request a Free Initial Consultation</Button></div></section>;
}
function EV() {
  return <><PageHero tag="Fluxera EV" title="Turnkey EV charging for your property." image="charging.webp" cta="Request a Free Initial Consultation">Coordinate EV charging installation in Vancouver and the Lower Mainland, from the first feasibility discussion through equipment procurement, installation and ongoing support.</PageHero>
    <section className="section"><div className="shell"><SectionTitle tag="Property types" title="Plan around the people who plug in.">We help you match the infrastructure and operating model to how your parking is used.</SectionTitle><Tiles data={sectors}/></div></section>
    <section className="section soft"><div className="shell"><SectionTitle tag="What we coordinate" title="A plan you can budget and build.">Each scope is tailored to your site, approvals and expected demand.</SectionTitle><Tiles data={[
      ['discover','Feasibility and EV-ready planning','Identify charging needs, site constraints and approval steps. Coordinate EV-ready planning and electrical capacity assessments through qualified professionals.'],
      ['gauge','Capacity and load management','Compare managed charging, phased installations and potential service upgrades with the technical team.'],
      ['plug','Charger selection and procurement','Compare equipment and network options for reliability, warranties, ongoing costs and compatibility with future phases.'],
      ['plan','Budget and incentives','Identify the costs of equipment, trenching or conduit, installation and software. Review potentially applicable incentives and filing deadlines.'],
      ['work','Installation coordination','Coordinate procurement, licensed contractors, installation sequencing and handover around property operations.'],
      ['support','Network, billing and support','Select access, payment and reporting options. Coordinate support and maintenance, and plan for additional stalls as use grows.'],
    ]}/></div></section>
    <Process/><FAQs/><CtaBand/>
  </>;
}
function Building() {
  return <><PageHero tag="Building Electrification" title="Plan around the power you have." image="building.webp" cta="Discuss Your Building">Fluxera Capacity and Fluxera Optimize are available for project-specific consultation. We can help you identify which questions to answer first and what qualified technical support your project would need.</PageHero>
    <section className="section" id="capacity"><div className="shell split"><SectionTitle tag="Fluxera Capacity" title="Will your electrical service support the next upgrade?">For property teams planning new loads such as chargers, heat pumps or equipment.</SectionTitle><div className="feature-box"><h3>What we can help you scope</h3><p>Identify the equipment you want to add, the information needed for a capacity assessment and the decisions that depend on it. Compare load management, phasing or a service upgrade with qualified professionals.</p><Button href={consultation} variant="link">Discuss Electrical Capacity</Button></div></div></section>
    <section className="section soft" id="optimize"><div className="shell split"><SectionTitle tag="Fluxera Optimize" title="Find out what’s driving your peaks.">For property teams that want to understand energy use and operating costs before investing in equipment or controls.</SectionTitle><div className="feature-box"><h3>What we can help you scope</h3><p>Explore utility data, monitoring needs and where scheduling or controls may help manage coincident loads. We’ll discuss what you can learn from existing information and where dedicated monitoring or an authorized professional would be useful.</p><Button href={consultation} variant="link">Discuss Energy Performance</Button></div></div></section>
    <section className="section"><div className="shell"><SectionTitle tag="Future projects" title="Plan upgrades in the right order.">These emerging options can inform a building roadmap. We discuss studies, vendors and qualified professionals before agreeing on a delivery scope.</SectionTitle><Tiles data={capabilities.filter(([icon]) => ['support','plug','bolt','work'].includes(icon))}/></div></section>
    <CtaBand title="What does your building need next?"/>
  </>;
}
function About() {
  return <><PageHero tag="About Fluxera Energy" title="Infrastructure experience. Practical electrification." cta="Discuss Your Project">Fluxera Energy is a Vancouver-based electrification company helping property owners turn a charging need into a plan they can implement.</PageHero>
    <section className="section"><div className="shell split"><SectionTitle tag="Our mission" title="Simplify the transition to cleaner infrastructure.">We help owners make commercially sound decisions about equipment, qualified technical work and the long-term operation of their buildings.</SectionTitle><div className="feature-box"><h3>Founded by a Professional Engineer</h3><p>Fluxera’s founder is a P.Eng. whose prior infrastructure roles included capital project delivery, engineering and construction coordination, procurement and contractor management, and oversight of risk, schedule and cost.</p><p>That experience informs how Fluxera coordinates projects. Regulated design and technical work are performed by appropriately qualified and authorized professionals. Licensed electrical contractors perform installation.</p></div></div></section>
    <Process/><CtaBand/>
  </>;
}
function Privacy() {
  return <section className="section"><article className="shell legal"><Eyebrow>Fluxera Energy</Eyebrow><h1>Privacy Policy</h1>
    <h2>What we collect and why</h2><p>When you submit an enquiry, Fluxera Energy collects the name, email address and any optional contact or project information you choose to provide. We use it to respond, assess the project fit, coordinate next steps you ask us to take and keep a record of our communications. Please avoid including sensitive personal details in the form.</p>
    <h2>Service providers and project partners</h2><p>Our web host and form provider help operate the site and process enquiries. Hosting and form infrastructure may process data outside Canada, where local laws may apply. We share project information with equipment suppliers or technical and installation professionals as needed to follow up on your request and seek consent where required. We may also disclose information where required or permitted by law.</p>
    <h2>Retention and safeguards</h2><p>We limit access to people who need the information and use safeguards appropriate to its sensitivity. We retain enquiry information as long as needed for the stated purposes, to resolve issues or to meet legal obligations, and then securely delete or anonymize it.</p>
    <h2>Access, correction and privacy questions</h2><p>To reach Fluxera’s privacy lead, request access or a correction, withdraw consent subject to applicable limits, or raise a privacy concern, use our <a href={consultation}>contact form</a> and indicate that your message is a privacy request. We may need to verify your identity. You can also contact the <a href="https://www.oipc.bc.ca/">Office of the Information and Privacy Commissioner for British Columbia</a>.</p>
  </article></section>;
}

const body = { home:Home, ev:EV, building:Building, about:About, contact:() => <ContactSection page/>, privacy:Privacy, missing:() => <PageHero tag="Page not found" title="We couldn’t find that page." cta="Return to homepage" href="/">Explore Fluxera’s EV charging and electrification solutions from the homepage.</PageHero> };

function schema(page) {
  const areas = [{ '@type':'City', name:'Vancouver' },{ '@type':'Place', name:'Metro Vancouver' },{ '@type':'Place', name:'Lower Mainland, British Columbia' }];
  const org = { '@type':'Organization','@id':domain+'/#organization', name:'Fluxera Energy', url:domain, logo:domain+'/favicon.svg', areaServed:areas };
  const graph = [org];
  if (page.id === 'ev') graph.push({ '@type':'Service', name:'EV charging infrastructure coordination', serviceType:'Commercial and multifamily EV charging', provider:{ '@id':org['@id'] }, url:domain+page.path, areaServed:areas });
  if (page.id === 'home') graph.push({ '@type':'WebSite', name:'Fluxera Energy', url:domain+'/', publisher:{ '@id':org['@id'] } });
  return JSON.stringify({ '@context':'https://schema.org', '@graph':graph });
}

export function Site({ page }) {
  const Body = body[page.id];
  const canonical = domain + page.path;
  const social = domain + '/assets/social.jpg';
  return <html lang="en-CA"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>{page.title}</title><meta name="description" content={page.description}/>
    {page.noindex ? <meta name="robots" content="noindex"/> : <link rel="canonical" href={canonical}/>}
    <link rel="icon" type="image/svg+xml" href="/favicon.svg"/><link rel="stylesheet" href="/assets/site.css"/>
    <meta property="og:type" content="website"/><meta property="og:locale" content="en_CA"/><meta property="og:site_name" content="Fluxera Energy"/><meta property="og:title" content={page.title}/><meta property="og:description" content={page.description}/><meta property="og:url" content={canonical}/><meta property="og:image" content={social}/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta property="og:image:alt" content="Illustration of EV charging stations at a commercial property at dusk"/>
    <meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={page.title}/><meta name="twitter:description" content={page.description}/><meta name="twitter:image" content={social}/>
    {!page.noindex && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:schema(page)}}/>}<script src="/assets/site.js" defer/>
  </head><body><Header path={page.path}/><main id="main" tabIndex="-1"><Body/></main><Footer/></body></html>;
}
