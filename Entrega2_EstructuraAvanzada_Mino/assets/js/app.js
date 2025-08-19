const y = document.getElementById('anio'); if (y) y.textContent = new Date().getFullYear();
(() => { const forms = document.querySelectorAll('.needs-validation'); Array.from(forms).forEach(form => {
  form.addEventListener('submit', e => { if (!form.checkValidity()) { e.preventDefault(); e.stopPropagation(); } form.classList.add('was-validated'); });
}); })();
(() => { const here = location.pathname.split('/').pop() || 'index.html'; document.querySelectorAll('.navbar .nav-link').forEach(a => {
  if (a.getAttribute('href') === here) { a.classList.add('active'); a.setAttribute('aria-current','page'); }
}); })();
