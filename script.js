const menuButton = document.querySelector('.menu-toggle');
// Product images open in an accessible, dismissible full-size preview.
const productImages = document.querySelectorAll('.knect-product-preview img, .flyerfly-photos img');
if (productImages.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'image-preview-dialog';
  dialog.setAttribute('aria-label', 'Product image preview');
  const close = document.createElement('button');
  close.className = 'image-preview-close';
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Close image preview');
  const preview = document.createElement('img');
  dialog.append(close, preview);
  document.body.append(dialog);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => document.body.classList.remove('image-preview-open'));
  productImages.forEach(img => {
    const oldLink = img.closest('a');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'product-image-trigger';
    trigger.setAttribute('aria-label', `Enlarge: ${img.alt}`);
    trigger.setAttribute('aria-haspopup', 'dialog');
    if (oldLink) { oldLink.replaceWith(trigger); trigger.append(img); }
    else { img.replaceWith(trigger); trigger.append(img); }
    trigger.addEventListener('click', () => {
      preview.src = img.currentSrc || img.src;
      preview.alt = img.alt;
      dialog.showModal();
      document.body.classList.add('image-preview-open');
    });
  });
}
const navigation = document.querySelector('#main-nav');
const siteHeaders = document.querySelectorAll('.site-header');
const updateHeaderState = () => siteHeaders.forEach(header => header.classList.toggle('is-scrolled', window.scrollY > 24));
window.addEventListener('scroll', updateHeaderState, { passive: true });
updateHeaderState();
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open menu' : 'Close menu');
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

// Keep the first line visible. Type the second line once per tab session.
// Screen readers and reduced-motion users receive the complete heading.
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
let hasSeenIntro = false;
try { hasSeenIntro = sessionStorage.getItem('northstar-intro-seen') === 'true'; } catch { /* Storage can be unavailable. */ }
if (!motionPreference.matches && hasSeenIntro) {
  document.querySelector('.hero')?.classList.add('hero-return');
}
if (!motionPreference.matches && !hasSeenIntro && typeLines.length > 1) {
  const line = typeLines[1];
  line.textContent = '';
  let characterIndex = 0;
  try { sessionStorage.setItem('northstar-intro-seen', 'true'); } catch { /* Animation still works without storage. */ }
  function typeNext() {
    line.classList.add('is-typing');
    line.textContent = line.dataset.type.slice(0, ++characterIndex);
    if (characterIndex < line.dataset.type.length) typingTimer = setTimeout(typeNext, 32);
    else line.classList.remove('is-typing');
  }
  typingTimer = setTimeout(typeNext, 120);
}
motionPreference.addEventListener('change', event => {
  if (event.matches) finishTyping();
});
// Never make returning to the page restart or resume an unfinished intro.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) finishTyping();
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
    const interest = fields.get('interest');
    const body = `Hi Northstar Labs, I’d like to know more about ${interest}.`;
    window.location.href = `https://api.whatsapp.com/send/?phone=923186807809&text=${encodeURIComponent(body)}&type=phone_number&app_absent=0`;
    document.querySelector('#form-status').textContent = 'Your WhatsApp message is ready to send.';
  });
}


// Reveal content once, without hiding the initial viewport or replaying on scroll-up.
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealTargets = document.querySelectorAll(
    '.work-section > h2, .products-heading, .products-intro, .service-card, .feature-copy, .flyerfly-graphic, ' +
    '.knect-graphic, .about-section > div, .building-cta > div, ' +
    '.about-lead, .about-story, .page-section-heading, .team-card, .page-cta, ' +
    '.contact-layout > *, .footer-heading, .footer-navigation'
  );
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-pending');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });
  revealTargets.forEach(element => {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add('scroll-reveal', 'is-pending');
    observer.observe(element);
    element.addEventListener('focusin', () => {
      element.classList.remove('is-pending');
      observer.unobserve(element);
    }, { once: true });
  });
  motionPreference.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    revealTargets.forEach(element => element.classList.remove('is-pending'));
  });
}
