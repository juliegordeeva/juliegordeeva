const header = document.getElementById('header');
const nav = document.getElementById('site-nav');
const navToggle = document.querySelector('.nav-toggle');
const leadForm = document.getElementById('leadForm');
const formStatus = document.getElementById('form-status');
const formSubmit = document.getElementById('form-submit');
const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/prof@jgordeeva.ru';
const isEn = document.documentElement.lang === 'en';

const copy = isEn
  ? {
      consent: 'Please confirm your consent to personal data processing.',
      required: 'Please fill in all required fields.',
      pending: 'Sending your request…',
      success: 'Request sent. I will get back to you via the contact you shared.',
      error: 'Could not send the form. Write to prof@jgordeeva.ru or Telegram @Prof_jouls.',
      subjectPrefix: 'Inquiry from gordeeva.radarexec.ru/en — ',
    }
  : {
      consent: 'Пожалуйста, подтвердите согласие на обработку персональных данных.',
      required: 'Заполните все обязательные поля формы.',
      pending: 'Отправляем заявку…',
      success: 'Заявка отправлена. Я свяжусь с вами по указанному контакту.',
      error: 'Не удалось отправить форму. Напишите на prof@jgordeeva.ru или в Telegram @Prof_jouls.',
      subjectPrefix: 'Заявка с сайта gordeeva.radarexec.ru — ',
    };

function closeNav() {
  nav?.classList.remove('is-open');
  header?.classList.remove('is-nav-open');
  navToggle?.setAttribute('aria-expanded', 'false');
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href');
    if (id === '#' || !id) return;

    const target = document.querySelector(id);
    if (!target) return;

    event.preventDefault();
    closeNav();

    const route = link.getAttribute('data-route');
    const routeSelect = document.getElementById('route');
    if (route && routeSelect) {
      routeSelect.value = route;
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}, { passive: true });

navToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  header.classList.toggle('is-nav-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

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

leadForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (formSubmit?.disabled) return;

  const consentPD = document.getElementById('consent-pd')?.checked;
  if (!consentPD) {
    setFormStatus(copy.consent, 'error');
    return;
  }

  const name = (document.getElementById('name')?.value || '').trim();
  const role = (document.getElementById('role')?.value || '').trim();
  const contact = (document.getElementById('contact')?.value || '').trim();
  const task = (document.getElementById('task')?.value || '').trim();
  const route = (document.getElementById('route')?.value || '').trim();
  const honeypot = (leadForm.querySelector('[name="_gotcha"]')?.value || '').trim();

  if (honeypot) return;

  if (!name || !role || !contact || !task || !route) {
    setFormStatus(copy.required, 'error');
    return;
  }

  const payload = {
    name,
    role,
    contact,
    task,
    route,
    language: document.documentElement.lang || 'ru',
    page: window.location.href,
    referrer: document.referrer || '',
    submitted_at: new Date().toISOString(),
    _subject: copy.subjectPrefix + route,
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
    setFormStatus(copy.success, 'success');
  } catch (error) {
    setFormStatus(copy.error, 'error');
  } finally {
    formSubmit.disabled = false;
    formSubmit.removeAttribute('aria-busy');
  }
});
