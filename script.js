const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const modal = document.querySelector('#booking-modal');
const bookingForm = document.querySelector('#booking-form');
const serviceSelect = document.querySelector('#service-select');
const nameInput = document.querySelector('#client-name');

function toggleMenu() {
  const open = navLinks.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', open);
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

function openBooking(service = '') {
  if (service) serviceSelect.value = service;
  
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => nameInput.focus(), 180);
}

function closeBooking() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

menuButton.addEventListener('click', toggleMenu);
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  if (navLinks.classList.contains('is-open')) toggleMenu();
}));

document.querySelector('#open-booking').addEventListener('click', () => openBooking());
document.querySelectorAll('.book-service').forEach(button => button.addEventListener('click', () => openBooking(button.dataset.service)));
document.querySelector('.modal-close').addEventListener('click', closeBooking);
modal.addEventListener('click', event => { if (event.target === modal) closeBooking(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeBooking(); });

bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const service = serviceSelect.value;
  const message = `Olá! Meu nome é ${name}. Gostaria de agendar o serviço: ${service}.`;
  // Troque o número abaixo pelo WhatsApp da barbearia, com DDI e DDD, sem espaços.
  const whatsappNumber = '5511999999999';
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  closeBooking();
});
