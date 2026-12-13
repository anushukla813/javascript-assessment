const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

const fullNameInput = document.getElementById("fullName");
const fullNameError = document.getElementById("fullNameError");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const phoneInput = document.getElementById("phone");
const phoneError = document.getElementById("phoneError");
const subjectInput = document.getElementById("subject");
const subjectError = document.getElementById("subjectError");
const messageInput = document.getElementById("message");
const messageError = document.getElementById("messageError");

function setError(input, errorElement, message) {
  errorElement.textContent = message;
  input.classList.add("invalid");
}

function clearError(input, errorElement) {
  errorElement.textContent = "";
  input.classList.remove("invalid");
}

function validateFullName() {
  const value = fullNameInput.value.trim();

  if (value === "") {
    setError(fullNameInput, fullNameError, "Full name is required.");
    return false;
  }

  clearError(fullNameInput, fullNameError);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === "") {
    setError(emailInput, emailError, "Email address is required.");
    return false;
  }

  if (!emailPattern.test(value)) {
    setError(emailInput, emailError, "Please enter a valid email address.");
    return false;
  }

  clearError(emailInput, emailError);
  return true;
}

function validatePhone() {
  const value = phoneInput.value.trim();
  const phonePattern = /^\+?\d{7,15}$/;

  if (value === "") {
    setError(phoneInput, phoneError, "Phone number is required.");
    return false;
  }

  if (!phonePattern.test(value)) {
    setError(phoneInput, phoneError, "Phone number must contain only digits (7 to 15), with an optional leading +.");
    return false;
  }

  clearError(phoneInput, phoneError);
  return true;
}

function validateSubject() {
  const value = subjectInput.value.trim();

  if (value === "") {
    setError(subjectInput, subjectError, "Subject is required.");
    return false;
  }

  clearError(subjectInput, subjectError);
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();

  if (value === "") {
    setError(messageInput, messageError, "Message is required.");
    return false;
  }

  if (value.length < 10) {
    setError(messageInput, messageError, "Message must be at least 10 characters long.");
    return false;
  }

  clearError(messageInput, messageError);
  return true;
}

function clearOnInput(input, errorElement) {
  input.addEventListener("input", function () {
    clearError(input, errorElement);
    successMessage.classList.add("hidden");
  });
}

clearOnInput(fullNameInput, fullNameError);
clearOnInput(emailInput, emailError);
clearOnInput(phoneInput, phoneError);
clearOnInput(subjectInput, subjectError);
clearOnInput(messageInput, messageError);

form.addEventListener("submit", function (event) {
  event.preventDefault();
  successMessage.classList.add("hidden");

  const isNameValid = validateFullName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isSubjectValid = validateSubject();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isPhoneValid && isSubjectValid && isMessageValid) {
    successMessage.classList.remove("hidden");
    form.reset();
  }
});

