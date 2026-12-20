// Animated counters (only when scrolled into view; skipped if reduced motion)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count;
  if (still) { el.textContent = end; return; }
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return; o.disconnect();
    let n = 0; const step = Math.max(1, Math.round(end / 60));
    const t = setInterval(() => { n = Math.min(end, n + step); el.textContent = n; if (n === end) clearInterval(t); }, 25);
  }).observe(el);
});
// Project filter
document.querySelectorAll('.filters [data-f]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filters .btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  document.querySelectorAll('.proj').forEach(p => p.classList.toggle('d-none', b.dataset.f !== 'all' && p.dataset.cat !== b.dataset.f));
}));
// Contact form validation (front-end only; see README to connect a real inbox)
const form = document.getElementById('cform');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const box = document.getElementById('msg'), ok = form.checkValidity() && /\S+@\S+\.\S+/.test(form.e.value);
  box.className = 'alert mt-3 ' + (ok ? 'alert-success' : 'alert-danger');
  box.textContent = ok ? 'Thanks, ' + form.n.value.split(' ')[0] + '. We have your request and will reply within one working day.'
                       : 'Please enter your name, a valid email and your project details.';
  if (ok) form.reset();
});
