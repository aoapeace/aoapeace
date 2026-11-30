const spotlightToggle = document.querySelector('#spotlight-toggle');
const spotlightDetails = document.querySelector('#spotlight-details');

if (spotlightToggle && spotlightDetails) {
  spotlightToggle.addEventListener('click', () => {
    const isExpanded = spotlightToggle.getAttribute('aria-expanded') === 'true';
    spotlightToggle.setAttribute('aria-expanded', String(!isExpanded));
    spotlightDetails.hidden = isExpanded;
    spotlightToggle.textContent = isExpanded
      ? 'Show featured details'
      : 'Hide featured details';
  });
}

const form = document.querySelector('.contact-form');

if (form) {
  const fields = {
    name: {
      input: document.querySelector('#name'),
      error: document.querySelector('#name-error'),
      requiredMessage: 'Please enter your name.'
    },
    email: {
      input: document.querySelector('#email'),
      error: document.querySelector('#email-error'),
      requiredMessage: 'Please enter your email address.'
    },
    message: {
      input: document.querySelector('#message'),
      error: document.querySelector('#message-error'),
      requiredMessage: 'Please share a few details about your project.'
    }
  };
  const status = document.querySelector('.form-status');

  const setError = (key, message) => {
    const field = fields[key];
    field.input.setAttribute('aria-invalid', 'true');
    field.input.classList.add('is-error');
    field.error.textContent = message;
  };

  const clearError = (key) => {
    const field = fields[key];
    field.input.setAttribute('aria-invalid', 'false');
    field.input.classList.remove('is-error');
    field.error.textContent = '';
  };

  const validateField = (key) => {
    const field = fields[key];
    const value = field.input.value.trim();

    if (!value) {
      setError(key, field.requiredMessage);
      return false;
    }

    if (key === 'email' && !field.input.checkValidity()) {
      setError(key, 'Enter a valid email address.');
      return false;
    }

    clearError(key);
    return true;
  };

  Object.entries(fields).forEach(([key, field]) => {
    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
      status.textContent = '';
      status.classList.remove('is-error-message', 'is-success-message');
    });

    field.input.addEventListener('blur', () => {
      if (field.input.value.trim() || field.input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isValid = Object.keys(fields).map(validateField).every(Boolean);
    if (!isValid) {
      status.textContent = 'Please correct the highlighted fields before submitting.';
      status.classList.add('is-error-message');
      status.classList.remove('is-success-message');
      const firstInvalidField = form.querySelector('[aria-invalid="true"]');
      firstInvalidField?.focus();
      return;
    }

    status.textContent = 'Thanks! Your form is valid. This demo does not send messages yet.';
    status.classList.add('is-success-message');
    status.classList.remove('is-error-message');
    form.reset();
    Object.keys(fields).forEach(clearError);
  });
}
