// elements
var emailInput    = document.getElementById('email');
var passwordInput = document.getElementById('password');
var toggleBtn     = document.getElementById('toggleBtn');
var form          = document.getElementById('loginForm');
var successBanner = document.getElementById('successMessage');

// ── show / hide password ──────────────────────────────────────────
toggleBtn.addEventListener('click', function () {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleBtn.textContent = 'Hide';
  } else {
    passwordInput.type = 'password';
    toggleBtn.textContent = 'Show';
  }
});


function showError(groupId, errorId, successId, message) {
  var group   = document.getElementById(groupId);
  var errorEl = document.getElementById(errorId);
  var okEl    = document.getElementById(successId);

  group.classList.remove('is-valid');
  group.classList.add('has-error');

  errorEl.textContent = '⚠ ' + message;
  errorEl.classList.add('visible');
  okEl.classList.remove('visible');
}

function showSuccess(groupId, errorId, successId) {
  var group   = document.getElementById(groupId);
  var errorEl = document.getElementById(errorId);
  var okEl    = document.getElementById(successId);

  group.classList.remove('has-error');
  group.classList.add('is-valid');

  errorEl.classList.remove('visible');
  okEl.classList.add('visible');
}

function clearField(groupId, errorId, successId) {
  var group   = document.getElementById(groupId);
  var errorEl = document.getElementById(errorId);
  var okEl    = document.getElementById(successId);

  group.classList.remove('has-error', 'is-valid');
  errorEl.classList.remove('visible');
  okEl.classList.remove('visible');
}

// ── clear state when user types ───────────────────────────────────

emailInput.addEventListener('input', function () {
  clearField('group-email', 'emailError', 'emailSuccess');
  successBanner.classList.remove('visible');
});

passwordInput.addEventListener('input', function () {
  clearField('group-password', 'passwordError', 'passwordSuccess');
  successBanner.classList.remove('visible');
});

// ── form submit ───────────────────────────────────────────────────

form.addEventListener('submit', function (e) {
  e.preventDefault();

  var email    = emailInput.value.trim();
  var password = passwordInput.value;
  var isValid  = true;

  successBanner.classList.remove('visible');

  // --- email ---
  if (email === '') {
    showError('group-email', 'emailError', 'emailSuccess', 'Email address is required.');
    isValid = false;
  } else if (!email.includes('@')) {
    showError('group-email', 'emailError', 'emailSuccess', 'Email must include an @ symbol.');
    isValid = false;
  } else if (email.indexOf('@') === email.length - 1 || !email.slice(email.indexOf('@')).includes('.')) {
    showError('group-email', 'emailError', 'emailSuccess', 'Email must have a valid domain (e.g. name@email.com).');
    isValid = false;
  } else {
    showSuccess('group-email', 'emailError', 'emailSuccess');
  }

  // --- password ---
  if (password === '') {
    showError('group-password', 'passwordError', 'passwordSuccess', 'Password is required.');
    isValid = false;
  } else if (password.length < 8) {
    showError('group-password', 'passwordError', 'passwordSuccess', 'Password must be at least 8 characters (' + password.length + ' of 8).');
    isValid = false;
  } else {
    showSuccess('group-password', 'passwordError', 'passwordSuccess');
  }

  if (isValid) {
    successBanner.classList.add('visible');

    if (document.getElementById('rememberMe').checked) {
      localStorage.setItem('savedEmail', email);
    } else {
      localStorage.removeItem('savedEmail');
    }
  }
});

// ── restore saved email on load ───────────────────────────────────

window.addEventListener('load', function () {
  var saved = localStorage.getItem('savedEmail');
  if (saved) {
    emailInput.value = saved;
    document.getElementById('rememberMe').checked = true;
  }
});