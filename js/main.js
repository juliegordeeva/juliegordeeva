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
  'career-support',
  'executive-visibility',
  'international',
  'assessment-business-review',
  'concept',
  'launch-system',
  'retainer',
  'representation',
  'producer-start',
  'book-expert',
  'help-choose',
]);

const TRACK_VALUES = new Set(['assessment-day', 'business-review']);

const copy = isEn
  ? {
      consent: 'Please confirm your consent to personal data processing.',
      required: 'Please fill in all required fields.',
      pending: 'Sending your request…',
      success: 'Thank you, I’ve received your enquiry. I’ll reply within one business day.',
      error: 'Could not send the form. Write to prof@jgordeeva.ru or Telegram @Prof_jouls.',
      subjectPrefix: 'Enquiry from gordeeva.radarexec.ru — ',
      trackRequired: 'Please choose Assessment Day or Business Review.',
      formTitleDefault: 'What would you like to discuss?',
      formLeadDefault: 'Tell me about your upcoming meeting or the work you would like me to handle. A couple of sentences will do.',
      formTitleByService: {
        'career-support': 'Discuss executive career support',
        representation: 'Discuss full representation',
        'producer-start': 'Discuss a short project',
        'book-expert': 'Book an expert',
      },
      formLeadByService: {
        'career-support': 'What role are you considering and where are you in the search? You can start with one immediate task. You don’t need to send your CV or other documents yet.',
        representation: 'What do people most often ask you about? If you have an invitation, tell me what the client wants and which terms you would like to discuss.',
        'producer-start': 'Which topic and audience would you like to explore? If you know how much time you can set aside, tell me.',
        'book-expert': 'Who is the audience? Please include the topic, format, language and date, plus the budget and any recording plans if known.',
      },
      taskLabel: 'A short description',
    }
  : {
      consent: 'Пожалуйста, подтвердите согласие на обработку персональных данных.',
      required: 'Заполните все обязательные поля формы.',
      pending: 'Отправляем заявку…',
      success: 'Спасибо, я получила ваш запрос. Отвечу в течение одного рабочего дня.',
      error: 'Не удалось отправить форму. Напишите на prof@jgordeeva.ru или в Telegram @Prof_jouls.',
      subjectPrefix: 'Заявка с сайта gordeeva.radarexec.ru — ',
      trackRequired: 'Выберите Assessment Day или Business Review.',
      formTitleDefault: 'Что вы хотите обсудить?',
      formLeadDefault: 'Напишите, какая встреча вам предстоит или какую работу вы хотите поручить продюсеру. Для начала хватит двух предложений.',
      formTitleByService: {
        'career-support': 'Обсудить карьерное сопровождение',
        representation: 'Обсудить полное представительство',
        'producer-start': 'Обсудить гибкий старт',
        'book-expert': 'Пригласить эксперта',
      },
      formLeadByService: {
        'career-support': 'Какую роль вы рассматриваете и на каком этапе поиска находитесь? Можно указать только ближайшую задачу. Резюме и документы для первого обращения не нужны.',
        representation: 'За каким советом к вам обращаются чаще всего? Если есть приглашение, укажите, чего ждёт заказчик и какие условия вы хотите обсудить.',
        'producer-start': 'Какую тему вы хотите проверить и кто ваша аудитория? Если уже знаете, сколько времени готовы выделить, напишите об этом.',
        'book-expert': 'Для какой аудитории вы готовите проект? Укажите тему, формат, язык и дату. Если знаете бюджет или планируете запись, напишите об этом.',
      },
      taskLabel: 'Коротко о задаче',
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

function syncFormCopy(service) {
  const titleEl = document.querySelector('#form .section-intro h2');
  const leadEl = document.querySelector('#form .section-intro .section-lead');
  const task = document.getElementById('task');
  const title = copy.formTitleByService[service] || copy.formTitleDefault;
  const lead = copy.formLeadByService[service] || copy.formLeadDefault;
  if (titleEl) titleEl.textContent = title;
  if (leadEl) leadEl.textContent = lead;
  if (task) {
    task.placeholder = copy.taskLabel;
    const label = task.closest('.form-row')?.querySelector('label');
    if (label) label.textContent = copy.taskLabel;
  }
}

function syncAssessmentFields() {
  const serviceSelect = document.getElementById('service');
  const trackSelect = document.getElementById('track');
  const videoCheckbox = document.getElementById('video-rehearsal');
  const trackRow = document.getElementById('track-row');
  const videoRow = document.getElementById('video-row');
  const isAssessment = serviceSelect?.value === 'assessment-business-review';
  if (trackRow) trackRow.hidden = !isAssessment;
  if (videoRow) videoRow.hidden = !isAssessment;
  if (!isAssessment) {
    if (trackSelect) trackSelect.value = '';
    if (videoCheckbox) videoCheckbox.checked = false;
  }
  syncFormCopy(serviceSelect?.value || '');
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

  let service = params.get('service') || '';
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
  if (
    serviceSelect?.value === 'assessment-business-review' &&
    trackSelect &&
    TRACK_VALUES.has(track)
  ) {
    trackSelect.value = track;
  }

  if (
    videoCheckbox &&
    params.get('video') === '1' &&
    serviceSelect?.value === 'assessment-business-review'
  ) {
    videoCheckbox.checked = true;
  }

  serviceSelect?.addEventListener('change', syncAssessmentFields);
  syncAssessmentFields();
}

applyQueryToForm();

/* Language switch: pass only validated service/track/video when leaving #form */
document.querySelectorAll('.lang-switch a').forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href || href === './' || link.getAttribute('aria-current') === 'page') return;

    const onForm = window.location.hash === '#form' || !!document.getElementById('leadForm');
    if (!onForm && !window.location.search) return;

    const serviceSelect = document.getElementById('service');
    const trackSelect = document.getElementById('track');
    const videoCheckbox = document.getElementById('video-rehearsal');

    const service = (serviceSelect?.value || new URLSearchParams(window.location.search).get('service') || '').trim();
    if (!SERVICE_VALUES.has(service) && window.location.hash !== '#form') return;

    try {
      const url = new URL(href, window.location.origin);
      const params = new URLSearchParams();
      if (SERVICE_VALUES.has(service)) params.set('service', service);
      if (
        service === 'assessment-business-review' &&
        TRACK_VALUES.has(trackSelect?.value || '')
      ) {
        params.set('track', trackSelect.value);
        if (videoCheckbox?.checked) params.set('video', '1');
      }
      const qs = params.toString();
      if (window.location.hash === '#form' || document.getElementById('leadForm')) {
        event.preventDefault();
        window.location.href = url.pathname + (qs ? '?' + qs : '') + '#form';
      }
    } catch (e) {
      /* keep native navigation */
    }
  });
});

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

  if (!SERVICE_VALUES.has(service)) {
    setFormStatus(copy.required, 'error');
    return;
  }

  if (service === 'assessment-business-review' && !TRACK_VALUES.has(track)) {
    setFormStatus(copy.trackRequired, 'error');
    return;
  }

  if (video && (service !== 'assessment-business-review' || !TRACK_VALUES.has(track))) {
    setFormStatus(copy.trackRequired, 'error');
    return;
  }

  const payload = {
    name,
    contact,
    role,
    task,
    service,
    language: document.documentElement.lang || 'ru',
    page: window.location.origin + window.location.pathname,
    referrer: document.referrer || '',
    submitted_at: new Date().toISOString(),
    _subject: copy.subjectPrefix + service + (track ? ' / ' + track : ''),
    _template: 'table',
    ...getUtmPayload(),
  };

  if (service === 'assessment-business-review') {
    payload.track = track;
    payload.video_rehearsal = video ? 'yes' : 'no';
  }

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
