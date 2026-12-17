// Bind the same submission and language-switch rules on both homepages.
function bindHomeEnquiry({ form, syncFields, hasManualChoice, restoreManualChoice }) {
  const name = form.elements.namedItem('name');
  const contact = form.elements.namedItem('contact');
  const message = form.elements.namedItem('task');
  const track = form.elements.namedItem('track');
  const video = form.elements.namedItem('video_rehearsal');
  const button = form.querySelector('[type="submit"]');
  const status = document.getElementById('form-status');
  const english = document.documentElement.lang.startsWith('en');
  const copy = english ? {
    pending: 'Sending your request…',
    success: 'Thank you. I’ve received your enquiry and will reply within one business day.',
    error: 'Your message didn’t go through. Please try again or contact me by email or on Telegram.',
    subject: 'Enquiry from gordeeva.radarexec.ru — ',
    missing: 'Please enter a message.'
  } : {
    pending: 'Отправляем заявку…',
    success: 'Спасибо, я получила ваш запрос. Отвечу в течение одного рабочего дня.',
    error: 'Запрос не отправлен. Попробуйте ещё раз или напишите мне на почту или в Telegram.',
    subject: 'Заявка с сайта gordeeva.radarexec.ru — ',
    missing: 'Коротко опишите задачу.'
  };

  // Only hand off a draft on a same-tab language change. Consume it once.
  const key = 'gordeeva.enquiry.language';
  function saveDraft(event) {
    if (button.disabled || (status.textContent && status.className === 'form-status is-success')) return;
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = new URL(event.currentTarget.href, location.href);
    if (target.origin !== location.origin) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({
        target: target.href, expires: Date.now() + 60000,
        name: name.value, contact: contact.value, task: message.value,
        manual: hasManualChoice()
      }));
    } catch {
      // Navigation still works when the browser blocks storage.
    }
  }
  function restoreDraft() {
    try {
      const raw = sessionStorage.getItem(key);
      if (!raw) return;
      sessionStorage.removeItem(key);
      const draft = JSON.parse(raw);
      if (draft.target !== location.href || draft.expires < Date.now()) return;
      name.value = draft.name;
      contact.value = draft.contact;
      message.value = draft.task;
      if (draft.manual) restoreManualChoice();
    } catch {
      // An unavailable or unreadable draft must never prevent a new enquiry.
    }
  }
  restoreDraft();
  for (const link of document.querySelectorAll('.languages a, #folio-consult-ru, #folio-consult-en')) {
    link.addEventListener('click', saveDraft);
  }

  function showStatus(state) {
    status.className = 'form-status is-' + state;
    status.textContent = copy[state];
  }
  form.addEventListener('input', () => {
    message.setCustomValidity('');
    if (!button.disabled) status.textContent = '';
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    message.setCustomValidity(message.value.trim() ? '' : copy.missing);
    if (!form.reportValidity()) return;

    syncFields();
    const service = form.dataset.service || 'help-choose';
    const review = service === 'assessment-business-review';
    const payload = {
      name: name.value.trim(),
      contact: contact.value.trim(),
      task: message.value.trim(),
      service,
      language: english ? 'en' : 'ru',
      page: location.origin + location.pathname,
      referrer: document.referrer || '',
      submitted_at: new Date().toISOString(),
      _subject: copy.subject + service + (review && track.value ? ' / ' + track.value : ''),
      _template: 'table'
    };
    if (review) {
      payload.track = track.value;
      payload.video_rehearsal = video.checked ? 'yes' : 'no';
    }

    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    showStatus('pending');
    try {
      const response = await fetch('https://formsubmit.co/ajax/prof@jgordeeva.ru', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const result = await response.json();
      if (result?.success !== true && result?.success !== 'true') {
        throw new Error('Unconfirmed enquiry');
      }
      showStatus('success');
    } catch {
      showStatus('error');
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  });
}
