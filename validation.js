const form = document.getElementById("form");

const email = document.getElementById("email");
const country = document.getElementById("country");
const postal = document.getElementById("postal");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Utility functions
function showError(input, message) {
  input.classList.add("invalid");
  input.nextElementSibling.textContent = message;
}

function clearError(input) {
  input.classList.remove("invalid");
  input.nextElementSibling.textContent = "";
}

email.addEventListener("input", () => {
  if (email.validity.typeMismatch) {
    showError(email, "Enter a valid email");
  } else if (email.value.trim() === "") {
    showError(email, "Email is required");
  } else {
    clearError(email);
  }
});

country.addEventListener("input", () => {
  if (country.value.trim() === "") {
    showError(country, "Country is required");
  } else {
    clearError(country);
  }
});

postal.addEventListener("input", () => {
  const pattern = /^[0-9]{5}$/; //5-digit

  if (postal.value.trim() === "") {
    showError(postal, "Postal code is required");
  } else if (!pattern.test(postal.value)) {
    showError(postal, "Must be 5 digits");
  } else {
    clearError(postal);
  }
});

password.addEventListener("input", () => {
  if (password.value.length < 6) {
    showError(password, "At least 6 characters");
  } else {
    clearError(password);
  }
});

confirmPassword.addEventListener("input", () => {
  if (confirmPassword.value !== password.value) {
    showError(confirmPassword, "Passwords do not match");
  } else {
    clearError(confirmPassword);
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Trigger all validations
  email.dispatchEvent(new Event("input"));
  country.dispatchEvent(new Event("input"));
  postal.dispatchEvent(new Event("input"));
  password.dispatchEvent(new Event("input"));
  confirmPassword.dispatchEvent(new Event("input"));

  // Check if any invalid fields exist
  const invalidInputs = document.querySelectorAll(".invalid");

  if (invalidInputs.length > 0) {
    alert("Fix errors before submitting");
  } else {
    alert("High five! Form submitted successfully");
  }
});
