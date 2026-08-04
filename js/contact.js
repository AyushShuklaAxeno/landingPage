const contactForm = document.querySelector('[data-contact-form]');
const contactMessage = document.querySelector('[data-contact-message]');

function setFieldError(fieldName, message) {
  const errorNode = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorNode) errorNode.textContent = message || '';
}

function validateContactForm(form) {
  const fields = ['name', 'email', 'subject', 'message'];
  let isValid = true;

  fields.forEach((fieldName) => setFieldError(fieldName, ''));

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  if (name.length < 2) {
    setFieldError('name', 'Enter your full name.');
    isValid = false;
  }

  if (!form.email.checkValidity()) {
    setFieldError('email', 'Enter a valid email address.');
    isValid = false;
  }

  if (subject.length < 3) {
    setFieldError('subject', 'Enter a subject.');
    isValid = false;
  }

  if (message.length < 10) {
    setFieldError('message', 'Message should be at least 10 characters.');
    isValid = false;
  }

  return isValid;
}

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!validateContactForm(contactForm)) {
    contactMessage.textContent = 'Please correct the highlighted fields.';
    contactMessage.dataset.state = 'error';
    return;
  }

  contactMessage.textContent = 'Message ready to send. Replace this with your API submission.';
  contactMessage.dataset.state = 'success';
  contactForm.reset();
});