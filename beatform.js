const form = document.getElementById('beat-request-form');
const fieldsToValidate = form.querySelectorAll('input, select, textarea');

fieldsToValidate.forEach(field => {
    field.addEventListener('input', () => validateField(field));
});

form.addEventListener('submit', function (e) {
    let isFormValid = true;

    fieldsToValidate.forEach(field => {
        if (!validateField(field)) {
            isFormValid = false;
        }
    });

    if (isFormValid) {
        window.location.href = "success.html?form=request"
    } else {
        e.preventDefault();
        form.querySelector('.invalid')?.focus();
    }
});

// Get references to the HTML elements
const selectDropdown = document.getElementById('genre-select');
const otherInputContainer = document.getElementById('other-genre-container');

// Listen for changes on the dropdown
selectDropdown.addEventListener('change', function () {
    // If the selected value is 'other', show the input field; otherwise, hide it
    if (this.value === 'other') {
        otherInputContainer.style.display = 'block';
    } else {
        otherInputContainer.style.display = 'none';
    }
});


// Parse the URL query string
const params = new URLSearchParams(window.location.search);
const deptValue = params.get("contract");

// If a parameter exists, find the dropdown and set its value
if (deptValue) {
    const dropdown = document.getElementById("contract");
    dropdown.value = deptValue;
}