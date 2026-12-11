const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");
const feedbackMessage = document.querySelector("#feedback-message");
const feedbackMessageCount = document.querySelector("#feedback-message-count");
const feedbackName = document.querySelector("#feedback-name");
const feedbackEmail = document.querySelector("#feedback-email");
const feedbackNameError = document.querySelector("#feedback-name-error");
const feedbackEmailError = document.querySelector("#feedback-email-error");

function setFeedbackError(field, errorElement, message) {
  const fieldWrapper = field.closest(".field");
  fieldWrapper.classList.toggle("feedback-field--invalid", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));
  errorElement.textContent = message;
}

function validateFeedbackName() {
  const value = feedbackName.value.trim();
  const namePattern = /^[A-Za-zА-Яа-яЁё]+(?:[ -][A-Za-zА-Яа-яЁё]+)*$/;
  const isValid = value === feedbackName.value && value.length > 0 && value.length <= 100 && namePattern.test(value);

  setFeedbackError(feedbackName, feedbackNameError, isValid ? "" : "Введите корректное имя и фамилию");
  return isValid;
}

function validateFeedbackEmail() {
  const value = feedbackEmail.value.trim();
  const parts = value.split("@");
  const localPart = parts[0] || "";
  const domain = parts[1] || "";
  const domainParts = domain.split(".");
  const localPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
  const domainPattern = /^[A-Za-z0-9-]+$/;
  const isValid = value === feedbackEmail.value
    && value.length > 0
    && value.length <= 254
    && parts.length === 2
    && !value.includes(" ")
    && localPart.length > 0
    && !localPart.startsWith(".")
    && !localPart.endsWith(".")
    && !localPart.includes("..")
    && localPattern.test(localPart)
    && domainParts.length >= 2
    && domainParts.every((part) => part.length > 0 && domainPattern.test(part) && !part.startsWith("-") && !part.endsWith("-"));

  setFeedbackError(feedbackEmail, feedbackEmailError, isValid ? "" : "Введите корректный адрес электронной почты");
  return isValid;
}

function updateFeedbackMessageCount() {
  feedbackMessageCount.textContent = `${feedbackMessage.value.length}/300`;
}

feedbackMessage.addEventListener("input", updateFeedbackMessageCount);
updateFeedbackMessageCount();

feedbackName.addEventListener("input", () => {
  if (feedbackNameError.textContent) validateFeedbackName();
});

feedbackEmail.addEventListener("input", () => {
  if (feedbackEmailError.textContent) validateFeedbackEmail();
});

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameIsValid = validateFeedbackName();
  const emailIsValid = validateFeedbackEmail();

  if (!nameIsValid || !emailIsValid) {
    const firstInvalidField = !nameIsValid ? feedbackName : feedbackEmail;
    firstInvalidField.focus();
    feedbackStatus.textContent = "";
    return;
  }

  feedbackForm.reset();
  feedbackStatus.textContent = "Спасибо, сообщение получено";
});
