const COLLEGE_CONTACT = Object.freeze({
  primaryPhone: '9036705075',
  secondaryPhone: '9743105075',
  email: 'surakshacampus@gmail.com',
  website: 'https://www.surakshacampus.com',
  socialHandle: 'surakshacampus'
});

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navLinks.classList.toggle('is-open', !isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
      navLinks.classList.remove('is-open');
    });
  });
}

const contactLinks = [
  { selector: '#primary-phone', href: `tel:+91${COLLEGE_CONTACT.primaryPhone}`, text: `+91 ${COLLEGE_CONTACT.primaryPhone.slice(0, 5)} ${COLLEGE_CONTACT.primaryPhone.slice(5)}` },
  { selector: '#secondary-phone', href: `tel:+91${COLLEGE_CONTACT.secondaryPhone}`, text: `+91 ${COLLEGE_CONTACT.secondaryPhone.slice(0, 5)} ${COLLEGE_CONTACT.secondaryPhone.slice(5)}` },
  { selector: '#contact-email', href: `mailto:${COLLEGE_CONTACT.email}`, text: COLLEGE_CONTACT.email },
  { selector: '#college-website', href: COLLEGE_CONTACT.website, text: 'www.surakshacampus.com' },
  { selector: '#college-facebook', href: `https://www.facebook.com/${COLLEGE_CONTACT.socialHandle}`, text: 'Facebook' },
  { selector: '#college-instagram', href: `https://www.instagram.com/${COLLEGE_CONTACT.socialHandle}`, text: 'Instagram' }
];

contactLinks.forEach(({ selector, href, text }) => {
  const link = document.querySelector(selector);
  if (!link) return;
  link.href = href;
  link.textContent = text;
});

const enquiryForm = document.querySelector('#enquiry-form');
const formNote = document.querySelector('#form-note');

if (enquiryForm && formNote) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;

    const formData = new FormData(enquiryForm);
    const values = Object.fromEntries(formData.entries());
    const subject = `Admissions enquiry: ${values.programme}`;
    const body = [
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email || 'Not provided'}`,
      `Programme of interest: ${values.programme}`,
      `Message: ${values.message || 'Not provided'}`
    ].join('\n');
    const mailto = `mailto:${COLLEGE_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formNote.textContent = 'Your email app should open with your enquiry ready to send.';
    window.location.href = mailto;
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());
