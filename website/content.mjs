export const domain = 'https://fluxeraenergy.ca';
export const email = 'hello@fluxeraenergy.ca';
export const pages = [
  { path:'/', title:'Electrical Equipment Sourcing in Canada | Fluxera Energy', description:'Request a quote for transformers, switchgear and circuit breakers for projects across Canada. Ask about new, surplus and refurbished equipment for your project.' },
  { path:'/privacy/', title:'Privacy Policy | Fluxera Energy', description:'How Fluxera handles contact details, project specifications and supplier enquiries.' },
  { path:'/404.html', file:'/404.html', title:'Page not found | Fluxera Energy', noindex:true },
  ...['contact','about','ev-charging','building-electrification'].map(slug => ({
    path:'/'+slug+'/', title:'Fluxera Energy', noindex:true,
    redirect: ({contact:'/#quote',about:'/#about'})[slug] || '/'
  }))
];
export const nav = [['Equipment','products'],['How it works','process'],['About us','about'],['Manufacturers','manufacturers'],['Contact','contact']];
export const benefits = [
  ['sources','More supplier options','Send one request to check alternatives beyond your usual suppliers.'],
  ['clock','Delivery timing','Check stock and factory lead times against your deadline.'],
  ['compare','Quote comparison','Compare delivered costs and terms.']
];
export const equipment = [
  ['Transformers', 'For pad-mounted, dry-type or other distribution units, share the kVA rating and voltages if known.'],
  ['Switchgear', 'Send your single-line diagram or specifications for low- or medium-voltage switchgear.'],
  ['Circuit breakers', 'For new or replacement breakers, include the model number and ratings if available.']
];
export const faqs = [
  ['Where in Canada can I request a quote?', 'We welcome enquiries from every province and territory. Share your site location so we can check freight costs, delivery options and timing with suppliers.'],
  ['Which transformers can I request?', 'We welcome requests for single-phase and three-phase units, including pad-mounted and dry-type transformers. Send us the rating and voltages or attach a spec sheet.'],
  ['What if I’m still bidding?','Select “Tendering” and tell us when you need pricing. If you don’t know the site date yet, select “To be confirmed”.'],
  ['Can I request new equipment only?','Yes. Choose “New only” in the equipment details. We’ll exclude surplus and refurbished units from the search.'],
  ['Who pays Fluxera?','We may be paid a commission by the supplier. We’ll tell you when that applies.'],
  ['Do you supply utility-owned transformers?','We focus on customer-owned equipment. If ownership is unclear, check with your project team or utility before requesting a quote.']
];
