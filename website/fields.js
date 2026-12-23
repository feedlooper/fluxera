// Shared by the static form and the quote handler. Keep these names stable for RFQs.
export const types = ['Transformer', 'Switchgear', 'Circuit breaker', 'Other'];
export const limit = 5 * 1024 * 1024;
export const labels = {
  equipment:'Equipment type', stage:'Project stage', location:'Site location (province or territory)',
  needed:'Needed on site', quoteBy:'Quote needed by', condition:'Acceptable condition',
  quantity:'Quantity', transformerType:'Transformer type', phase:'Phase',
  kva:'Transformer rating (kVA)', primary:'Primary voltage',
  secondary:'Secondary voltage', voltage:'Rated voltage', current:'Current rating (A)',
  model:'Make or model', lead:'Current quoted lead time', notes:'Notes',
  name:'Name', company:'Company', email:'Email', phone:'Phone'
};
