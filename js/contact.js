/* ============================================================
   contact.js — ZAHAA Hotels: contact.html
   Member 1 | Features:
     - Forms & Input: contact form with live validation
     - Interaction: FAQ accordion (Bootstrap), char counter
     - State & Memory: submitted messages stored in localStorage
   ============================================================ */

'use strict';

/* ---- CHARACTER COUNTER ---- */
function initCharCounter() {
  const msgField = document.getElementById('contactMessage');
  const counter = document.getElementById('char-count');
  if (!msgField || !counter) return;

  const MAX = 500;
  msgField.setAttribute('maxlength', MAX);

  msgField.addEventListener('input', () => {
    const len = msgField.value.length;
    counter.textContent = `${len} / ${MAX}`;
    counter.style.color = len > MAX * 0.9 ? '#dc3545' : 'var(--text-muted)';
  });
}

/* ---- REAL-TIME VALIDATION ---- */
function initLiveValidation() {
  const fields = ['contactName', 'contactEmail', 'contactPhone', 'contactSubject', 'contactMessage'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', () => validateField(el));
    el.addEventListener('input', () => {
      if (el.classList.contains('is-invalid')) validateField(el);
    });
  });
}

function validateField(el) {
  el.classList.remove('is-invalid', 'is-valid');
  const val = el.value.trim();

  if (el.required && !val) {
    el.classList.add('is-invalid');
    return false;
  }

  if (el.type === 'email' && val) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      el.classList.add('is-invalid');
      return false;
    }
  }

  if (el.type === 'tel' && val) {
    const phoneRegex = /^[+0-9\s\-]{7,15}$/;
    if (!phoneRegex.test(val)) {
      el.classList.add('is-invalid');
      return false;
    }
  }

  if (el.id === 'contactMessage' && val.length < 20) {
    el.classList.add('is-invalid');
    return false;
  }

  if (val) el.classList.add('is-valid');
  return true;
}

/* ---- FORM SUBMIT ---- */
function handleContactSubmit(e) {
  e.preventDefault();

  const fields = [
    document.getElementById('contactName'),
    document.getElementById('contactEmail'),
    document.getElementById('contactPhone'),
    document.getElementById('contactSubject'),
    document.getElementById('contactMessage')
  ];

  let valid = true;
  fields.forEach(f => { if (f && !validateField(f)) valid = false; });

  if (!valid) {
    const firstInvalid = document.querySelector('.is-invalid');
    if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const submission = {
    name: document.getElementById('contactName').value.trim(),
    email: document.getElementById('contactEmail').value.trim(),
    phone: document.getElementById('contactPhone').value.trim() || 'Not provided',
    subject: document.getElementById('contactSubject').value,
    message: document.getElementById('contactMessage').value.trim(),
    timestamp: new Date().toISOString()
  };

  const existing = JSON.parse(localStorage.getItem('zahaa_contact_messages') || '[]');
  existing.push(submission);
  localStorage.setItem('zahaa_contact_messages', JSON.stringify(existing));

  showSuccessState();
}

function showSuccessState() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form) form.style.display = 'none';
  if (success) success.style.display = 'block';
}

function resetForm() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form) {
    form.reset();
    form.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
      el.classList.remove('is-valid', 'is-invalid');
    });
    const counter = document.getElementById('char-count');
    if (counter) counter.textContent = '0 / 500';
    form.style.display = 'block';
  }
  if (success) success.style.display = 'none';
}

/* ---- TOAST ---- */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerHTML = message;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'assertive');
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = '0.4s';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  initCharCounter();
  initLiveValidation();
});
