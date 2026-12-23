(() => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  const button = form.querySelector('button[type="submit"]');
  const requestedSubject = new URLSearchParams(location.search).get('subject');
  const subjects = { collaboration: 'Collaboration', survey: 'Survey proposal' };
  if (Object.hasOwn(subjects, requestedSubject)) {
    form.elements.CONTACT_SUBJECT.value = subjects[requestedSubject];
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (location.protocol === 'file:') {
      status.textContent = 'To send your message, open the site through a web server. Your text is still here.';
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your message...';
    try {
      const endpoint = new URL(form.action);
      endpoint.searchParams.set('isAjax', '1');
      const result = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { accept: 'application/json' }, signal: controller.signal });
      const data = await result.json();
      if (!result.ok || data.success !== true) throw new Error('Submission not confirmed');
      form.reset();
      status.textContent = 'Brevo accepted your submission. If you do not receive a reply, please email us directly.';
    } catch {
      status.textContent = 'We could not confirm your message was sent. Your text is still here; please try again or email us directly.';
    } finally {
      clearTimeout(timer);
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
})();
