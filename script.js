const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('is-open', !expanded);
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);
document.querySelector('#year').textContent = new Date().getFullYear();

// Text is complete without JavaScript and announced once by the heading's label.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const typeLines = [...document.querySelectorAll('[data-type]')];
let typingTimer;
function finishTyping() {
  clearTimeout(typingTimer);
  typeLines.forEach(line => {
    line.textContent = line.dataset.type;
    line.classList.remove('is-typing');
  });
}
if (!motionPreference.matches && typeLines.length) {
  typeLines.forEach(line => { line.textContent = ''; });
  let lineIndex = 0;
  let characterIndex = 0;
  function typeNext() {
    const line = typeLines[lineIndex];
    line.classList.add('is-typing');
    line.textContent = line.dataset.type.slice(0, ++characterIndex);
    if (characterIndex < line.dataset.type.length) {
      typingTimer = setTimeout(typeNext, 48);
    } else {
      line.classList.remove('is-typing');
      lineIndex++;
      characterIndex = 0;
      if (lineIndex < typeLines.length) typingTimer = setTimeout(typeNext, 200);
    }
  }
  typingTimer = setTimeout(typeNext, 180);
}

let revealObserver;
if (!motionPreference.matches && 'IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.feature-copy, .flyerfly-graphic, .knect-graphic, .page-section-heading, .team-card').forEach(element => {
    element.classList.add('reveal-ready');
    revealObserver.observe(element);
  });
}
motionPreference.addEventListener('change', event => {
  if (!event.matches) return;
  finishTyping();
  revealObserver?.disconnect();
  document.querySelectorAll('.reveal-ready').forEach(element => element.classList.add('is-visible'));
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const product = new URLSearchParams(window.location.search).get('product');
  const interest = contactForm.elements.namedItem('interest');
  if ([...interest.options].some(option => option.value === product)) interest.value = product;
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const fields = new FormData(contactForm);
    const subject = `Northstar enquiry: ${fields.get('interest')}`;
    const body = `Name: ${fields.get('name')}\nEmail: ${fields.get('email')}\n\n${fields.get('message')}`;
    window.location.href = `mailto:hello@northstarlabs.pk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector('#form-status').textContent = 'Your email draft is ready to open. If your email app did not open, email hello@northstarlabs.pk directly.';
  });
}
