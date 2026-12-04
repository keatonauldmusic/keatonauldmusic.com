// --- Wire up listeners exactly the same way ---
const contactform = document.getElementById('contact-form');
const contactFTV = contactform.querySelectorAll('input, select, textarea');

contactFTV.forEach(field => {
  field.addEventListener('input', () => validateField(field));
});

contactform.addEventListener('submit', function (e) {
  let isFormValid = true;

  contactFTV.forEach(field => {
    if (!validateField(field)) {
      isFormValid = false;
    }
  });

  if (isFormValid) {
    window.location.href = "success.html?form=contact"
  } else {
    e.preventDefault();
    contactform.querySelector('.invalid')?.focus();
  }
});
