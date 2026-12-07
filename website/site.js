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

for (const form of document.querySelectorAll('[data-enquiry]')) {
  const button = form.querySelector('button[type="submit"]');
  const label = button.querySelector('span');
  const error = form.querySelector('[role="alert"]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled || !form.getAttribute('action')) return;
    button.disabled = true;
    const original = label.textContent;
    label.textContent = 'Sending…';
    error.hidden = true;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
        body: new URLSearchParams(new FormData(form)),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || (await response.json()).ok !== true) {
        throw new Error('Enquiry could not be submitted');
      }
      form.reset();
      const confirmation = form.parentElement.querySelector('[data-confirmation]');
      form.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    } catch {
      error.hidden = false;
    } finally {
      label.textContent = original;
      button.disabled = false;
    }
  });
}
