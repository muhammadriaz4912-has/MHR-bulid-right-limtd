document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const name = document.getElementById('name').value.trim();
      const message = document.getElementById('formMessage');
      message.textContent = `Thank you, ${name}! Your demo message has been received in this browser.`;
      message.className = 'mt-3 mb-0 text-success fw-semibold';
      form.reset();
    });
  }
});