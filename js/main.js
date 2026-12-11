const header = document.getElementById('header');
const nav = document.getElementById('site-nav');
const navToggle = document.querySelector('.nav-toggle');
const leadForm = document.getElementById('leadForm');
const formStatus = document.getElementById('form-status');
const formSubmit = document.getElementById('form-submit');
const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/prof@jgordeeva.ru';
const isEn = document.documentElement.lang === 'en';

const SERVICE_VALUES = new Set([
  'career-research',
  'career-consultation',
  'executive-visibility',
  'international',
  'assessment-business-review',
  'concept',
  'launch-system',
  'retainer',
  'help-choose',
]);

const TRACK_VALUES = new Set(['assessment-day', 'business-review']);

const copy = isEn
  ? {
      consent: 'Please confirm your consent to personal data processing.',
      required: 'Please fill in all required fields.',
      pending: 'Sending your request…',
      success: 'Thank you for your enquiry. I’ll reply within one business day.',
      error: 'Could not send the form. Write to prof@jgordeeva.ru or Telegram @Prof_jouls.',
      subjectPrefix: 'Enquiry from gordeeva.radarexec.ru — ',
      trackRequired: 'Please choose Assessment Day or Business Review.',
    }
  : {
      consent: 'Пожалуйста, подтвердите согласие на обработку персональных данных.',
      required: 'Заполните все обязательные поля формы.',
      pending: 'Отправляем заявку…',
      success: 'Запрос получен. Отвечу в течение одного рабочего дня.',
      error: 'Не удалось отправить форму. Напишите на prof@jgordeeva.ru или в Telegram @Prof_jouls.',
      subjectPrefix: 'Заявка с сайта gordeeva.radarexec.ru — ',
      trackRequired: 'Выберите Assessment Day или Business Review.',
    };

function closeNav() {
  if (!nav || !navToggle) return;
  nav.classList.remove('is-open');
  header?.classList.remove('is-nav-open');
  navToggle.setAttribute('aria-expanded', 'false');
  nav.hidden = window.matchMedia('(max-width: 900px)').matches;
}

function openNav() {
  if (!nav || !navToggle) return;
  nav.hidden = false;
  nav.classList.add('is-open');
  header?.classList.add('is-nav-open');
  navToggle.setAttribute('aria-expanded', 'true');
}

function syncNavForViewport() {
  if (!nav || !navToggle) return;
  const mobile = window.matchMedia('(max-width: 900px)').matches;
  if (!mobile) {
    nav.hidden = false;
    nav.classList.remove('is-open');
    header?.classList.remove('is-nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    return;
  }
  if (!nav.classList.contains('is-open')) {
    nav.hidden = true;
  }
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href');
    if (id === '#' || !id) return;

    const target = document.querySelector(id);
    if (!target) return;

    event.preventDefault();
    closeNav();
    navToggle?.focus();

    const service = link.getAttribute('data-service');
    const track = link.getAttribute('data-track');
    const video = link.getAttribute('data-video');
    const serviceSelect = document.getElementById('service');
    const trackSelect = document.getElementById('track');
    const videoCheckbox = document.getElementById('video-rehearsal');

    if (service && serviceSelect && SERVICE_VALUES.has(service)) {
      serviceSelect.value = service;
      serviceSelect.dispatchEvent(new Event('change'));
    }
    if (track && trackSelect && TRACK_VALUES.has(track)) {
      trackSelect.value = track;
    }
    if (video === '1' && videoCheckbox) {
      videoCheckbox.checked = true;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof target.focus === 'function') {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
});

window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}, { passive: true });

navToggle?.addEventListener('click', () => {
  const isOpen = nav?.classList.contains('is-open');
  if (isOpen) {
    closeNav();
    navToggle.focus();
  } else {
    openNav();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
    closeNav();
    navToggle?.focus();
  }
});

window.addEventListener('resize', syncNavForViewport);
syncNavForViewport();

function setFormStatus(message, type) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.hidden = false;
  formStatus.className = 'form-status is-' + type;
}

function getUtmPayload() {
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const utm = {};
  keys.forEach((key) => {
    const value = params.get(key);
    if (value) utm[key] = value;
  });
  return utm;
}

function applyQueryToForm() {
  if (!leadForm) return;
  const params = new URLSearchParams(window.location.search);
  const serviceSelect = document.getElementById('service');
  const trackSelect = document.getElementById('track');
  const videoCheckbox = document.getElementById('video-rehearsal');
  const trackRow = document.getElementById('track-row');
  const videoRow = document.getElementById('video-row');

  let service = params.get('service') || '';
  // Back-compat for older package deep-links
  const legacyRoute = params.get('route');
  if (!service && legacyRoute) {
    const map = {
      'личный бренд': 'concept',
      'система запуска': 'launch-system',
      сопровождение: 'retainer',
      'personal brand': 'concept',
      'launch system': 'launch-system',
      retainer: 'retainer',
    };
    service = map[legacyRoute] || '';
  }

  if (serviceSelect && SERVICE_VALUES.has(service)) {
    serviceSelect.value = service;
  }

  const track = params.get('track') || '';
  if (trackSelect && TRACK_VALUES.has(track)) {
    trackSelect.value = track;
  }

  if (videoCheckbox && params.get('video') === '1') {
    videoCheckbox.checked = true;
  }

  function syncAssessmentFields() {
    const isAssessment = serviceSelect?.value === 'assessment-business-review';
    if (trackRow) trackRow.hidden = !isAssessment;
    if (videoRow) videoRow.hidden = !isAssessment;
    if (!isAssessment) {
      if (trackSelect) trackSelect.value = '';
      if (videoCheckbox) videoCheckbox.checked = false;
    }
  }

  serviceSelect?.addEventListener('change', syncAssessmentFields);
  syncAssessmentFields();
}

applyQueryToForm();

leadForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (formSubmit?.disabled) return;

  const consentPD = document.getElementById('consent-pd')?.checked;
  if (!consentPD) {
    setFormStatus(copy.consent, 'error');
    return;
  }

  const name = (document.getElementById('name')?.value || '').trim();
  const contact = (document.getElementById('contact')?.value || '').trim();
  const role = (document.getElementById('role')?.value || '').trim();
  const task = (document.getElementById('task')?.value || '').trim();
  const service = (document.getElementById('service')?.value || '').trim();
  const track = (document.getElementById('track')?.value || '').trim();
  const video = !!document.getElementById('video-rehearsal')?.checked;
  const honeypot = (leadForm.querySelector('[name="_gotcha"]')?.value || '').trim();

  if (honeypot) return;

  if (!name || !contact || !task || !service) {
    setFormStatus(copy.required, 'error');
    return;
  }

  if (service === 'assessment-business-review' && !TRACK_VALUES.has(track)) {
    setFormStatus(copy.trackRequired, 'error');
    return;
  }

  if (video && service !== 'assessment-business-review') {
    setFormStatus(copy.trackRequired, 'error');
    return;
  }

  const payload = {
    name,
    contact,
    role,
    task,
    service,
    track: track || '',
    video_rehearsal: video ? 'yes' : 'no',
    language: document.documentElement.lang || 'ru',
    page: window.location.origin + window.location.pathname,
    referrer: document.referrer || '',
    submitted_at: new Date().toISOString(),
    _subject: copy.subjectPrefix + service + (track ? ' / ' + track : ''),
    _template: 'table',
    ...getUtmPayload(),
  };

  formSubmit.disabled = true;
  formSubmit.setAttribute('aria-busy', 'true');
  setFormStatus(copy.pending, 'pending');

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('Formsubmit HTTP ' + response.status);
    }

    leadForm.reset();
    applyQueryToForm();
    setFormStatus(copy.success, 'success');
  } catch (error) {
    setFormStatus(copy.error, 'error');
  } finally {
    formSubmit.disabled = false;
    formSubmit.removeAttribute('aria-busy');
  }
});
