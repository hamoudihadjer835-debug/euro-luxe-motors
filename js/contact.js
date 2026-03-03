/* ============================================
   EURO LUXE MOTORS — Contact Page JavaScript
   ============================================ */

function submitForm(e) {
  e.preventDefault();

  const firstName = document.getElementById('first-name').value.trim();
  const lastName  = document.getElementById('last-name').value.trim();
  const email     = document.getElementById('email').value.trim();
  const message   = document.getElementById('message').value.trim();
  let valid = true;

  // Clear errors
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');

  if (!firstName) {
    document.getElementById('err-first-name').textContent = 'First name is required.';
    valid = false;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('err-email').textContent = 'Please enter a valid email address.';
    valid = false;
  }
  if (!message) {
    document.getElementById('err-message').textContent = 'Please enter a message.';
    valid = false;
  }

  if (!valid) return;

  // Simulate submission (replace with real backend / EmailJS / Formspree)
  const btn = document.querySelector('.submit-btn');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('contact-form').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
  }, 1200);
}

function resetForm() {
  document.getElementById('contact-form').reset();
  document.getElementById('contact-form').style.display = 'block';
  document.getElementById('form-success').style.display = 'none';
  const btn = document.querySelector('.submit-btn');
  btn.textContent = 'Send Enquiry →';
  btn.disabled = false;
}
