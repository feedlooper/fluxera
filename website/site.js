const menu = document.querySelector('.mobile-menu');
if (menu) {
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  for (const link of menu.querySelectorAll('a')) {
    link.addEventListener('click', () => { menu.open = false; });
  }
}

import { labels, limit } from './fields.js';

const form = document.getElementById('rfq');
if (form) initQuote(form);

function initQuote(form) {
  const fields = form.elements;
  const endpoint = form.dataset.endpoint;
  const preview = form.dataset.preview === 'local';
  const submit = form.querySelector('button[type="submit"]');
  const status = document.getElementById('status');
  const removeFile = document.getElementById('remove-file');
  const draft = document.getElementById('draft');
  let awaitingVerification = false;
  const report = (message,error=false) => {
    awaitingVerification = false;
    status.textContent = message;
    status.dataset.error = error;
    if (message) status.focus();
  };
  function sync() {
    if (fields.spec) {
      const file = fields.spec.files[0];
      document.getElementById('file-name').textContent = file?.name || 'Choose a PDF';
      removeFile.hidden = !file;
    }
    const transformer = fields.equipment.value === 'Transformer';
    const transformerFields = ['transformerType','phase','kva','primary','secondary'];
    for (const key of [...transformerFields,'voltage','current']) {
      const hidden = transformer !== transformerFields.includes(key);
      fields[key].disabled = hidden;
      fields[key].parentElement.hidden = hidden;
    }
    draft.hidden = true;
    document.getElementById('copy').value = '';
    report('');
  }
  removeFile?.addEventListener('click',()=>{
    fields.spec.value = '';
    sync();
    fields.spec.focus();
  });
  for (const link of document.querySelectorAll('[data-type], .hero .actions a:first-child')) {
    link.addEventListener('click', () => {
      if (!link.dataset.type) return;
      fields.equipment.value = link.dataset.type;
      sync();
    });
  }
  form.addEventListener('input',sync);
  window.addEventListener('pageshow',sync);
  form.addEventListener('submit',async event => {
    event.preventDefault();
    if (submit.disabled) return;
    if (fields.website.value) return report('Unable to process this request. Please email us directly.',true);
    for (const field of form.querySelectorAll('input[required]')) {
      if (!field.value.trim()) {
        field.focus();
        field.setCustomValidity('Please enter a value.');
        field.reportValidity();
        field.oninput = () => field.setCustomValidity('');
        return;
      }
    }
    const data = new FormData(form);
    const body = Object.entries(labels).filter(([key])=>data.get(key))
      .map(([key,label])=>label+': '+data.get(key)).join('\r\n');
    const showSummary = (text=body) => {
      document.getElementById('copy').value = text;
      draft.hidden = false;
    };
    if (!endpoint && !preview) {
      showSummary();
      const url = 'mailto:hello@fluxeraenergy.ca?subject=Quote%20request%20-%20'+encodeURIComponent(data.get('equipment'))+'&body='+encodeURIComponent(body);
      if (url.length > 1900) return report('Please copy the details below into an email to hello@fluxeraenergy.ca. Attach your PDF before sending.');
      report('Nothing has been sent yet. Attach any PDF and send the draft from your email app, or copy the details below to hello@fluxeraenergy.ca.');
      window.location.href = url;
      return;
    }
    const file = fields.spec.files[0];
    if (file && (file.size > limit || !file.size || !/\.pdf$/i.test(file.name) || file.type !== 'application/pdf')) {
      return report('Choose a PDF up to 5 MB or remove the attachment.',true);
    }
    if (preview) {
      showSummary(body + (file?'\r\nPDF: '+file.name:''));
      return report('Preview only. Nothing has been sent. Review your details below.');
    }
    if (!data.get('cf-turnstile-response')) {
      showSummary();
      report('Complete the spam check first. If it does not load, email hello@fluxeraenergy.ca and attach your PDF.',true);
      awaitingVerification = true;
      return;
    }
    draft.hidden = true;
    submit.disabled = true;
    report('Sending your request…');
    try {
      const response = await fetch(endpoint,{method:'POST',body:data,signal:AbortSignal.timeout(30000)});
      const result = await response.json();
      if (response.ok && result.accepted === true && typeof result.id === 'string' && result.id.trim() && !result.error) {
        form.reset();
        sync();
        report('Thank you. Our email service accepted your quote request for delivery to Fluxera.');
      } else if ([400,403,413].includes(response.status) && result.error) {
        report(result.error,true);
      } else throw new Error('Unconfirmed');
    } catch {
      showSummary();
      report('We couldn’t confirm delivery. Your details are still here. Try again or copy them into an email to hello@fluxeraenergy.ca and attach your PDF.',true);
    } finally {
      submit.disabled = false;
      window.turnstile?.reset();
    }
  });
  sync();
  form.hidden = false;
  if (endpoint) {
    // Only clear a pending challenge warning. Preserve delivery errors and receipts.
    window.fluxeraQuoteVerified = () => {
      if (awaitingVerification) sync();
    };
    form.querySelector('.cf-turnstile').dataset.callback = 'fluxeraQuoteVerified';
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.onerror = () => report('Spam check unavailable. Please email hello@fluxeraenergy.ca.',true);
    document.head.append(script);
  }
}

// Each scene has a quote link for the equipment shown. Browsing alone never edits an RFQ.
const gallery = document.querySelector('.gallery');
if (gallery) {
  const pictures = [...document.querySelectorAll('.hero picture')];
  const [previous,next] = gallery.querySelectorAll('button');
  const link = gallery.querySelector('a');
  const heroQuote = document.querySelector('.hero .actions a');
  const pad = number => String(number).padStart(2,'0');
  let current = 0;

  function step(direction) {
    pictures[current].hidden = true;
    current = (current + direction + pictures.length) % pictures.length;
    const picture = pictures[current];
    picture.hidden = false;
    heroQuote.dataset.type = link.dataset.type = picture.dataset.product;
    link.querySelector('span').textContent = picture.dataset.label;
    gallery.querySelector('.count').textContent = pad(current+1)+' / '+pad(pictures.length);
  }
  previous.addEventListener('click',()=>step(-1));
  next.addEventListener('click',()=>step(1));
  gallery.addEventListener('keydown',event=>{
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  gallery.hidden = false;
}

// Manual steps so the visitor can read and compare at their own pace.
const walkthrough = document.querySelector('.demo');
if (walkthrough) initDemo(walkthrough);

function initDemo(root) {
  const tablist = root.querySelector('[role=tablist]');
  const tabs = [...tablist.querySelectorAll('[role=tab]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const small = matchMedia('(max-width: 960px)');
  const orient = () => tablist.setAttribute('aria-orientation',small.matches?'horizontal':'vertical');
  orient();
  small.addEventListener('change',orient);

  function show(index,focusTab=true) {
    tabs.forEach((tab,i)=>{
      tab.setAttribute('aria-selected',String(i===index));
      tab.tabIndex = i===index ? 0 : -1;
      panels[i].hidden = i!==index;
    });
    if (focusTab) {
      tabs[index].focus({preventScroll:true});
      const head = small.matches ? tablist : root;
      if (head.getBoundingClientRect().top < 0 || panels[index].getBoundingClientRect().bottom > window.innerHeight) {
        head.scrollIntoView({block:'start'});
      }
    }
  }
  function choose(id) {
    for(const btn of root.querySelectorAll('[data-choice]')) {
      btn.setAttribute('aria-pressed',String(btn.dataset.choice===id));
    }
    for(const block of root.querySelectorAll('[data-summary]')) {
      block.hidden = block.dataset.summary!==id;
    }
  }

  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>show(i));
    tab.addEventListener('keydown',event=>{
      const keys = small.matches ? ['ArrowLeft','ArrowRight'] : ['ArrowUp','ArrowDown'];
      const offsets = {Home:0,End:tabs.length-1,[keys[0]]:(i+tabs.length-1)%tabs.length,[keys[1]]:(i+1)%tabs.length};
      if (Object.hasOwn(offsets,event.key)) {
        event.preventDefault();
        show(offsets[event.key]);
      }
    });
  });
  for (const btn of root.querySelectorAll('[data-go]')) btn.addEventListener('click',()=>show(Number(btn.dataset.go)));
  for (const btn of root.querySelectorAll('[data-review]')) btn.addEventListener('click',()=>{
    choose(btn.dataset.review);
    show(3);
  });
  for (const btn of root.querySelectorAll('[data-choice]')) btn.addEventListener('click',()=>choose(btn.dataset.choice));
  const shortcut = document.querySelector('.sample-shortcut');
  if (shortcut) {
    shortcut.addEventListener('click',()=>show(2,false));
    shortcut.hidden = false;
  }
  for(const link of document.querySelectorAll('header a[href$="#process"]')) {
    link.addEventListener('click',()=>show(0,false));
  }
  root.classList.add('ready');
}
