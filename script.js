const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");
const feedbackMessage = document.querySelector("#feedback-message");
const feedbackMessageCount = document.querySelector("#feedback-message-count");
const feedbackName = document.querySelector("#feedback-name");
const feedbackEmail = document.querySelector("#feedback-email");
const feedbackPhone = document.querySelector("#feedback-phone");
const feedbackNameError = document.querySelector("#feedback-name-error");
const feedbackEmailError = document.querySelector("#feedback-email-error");
const feedbackPhoneError = document.querySelector("#feedback-phone-error");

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

function formatFeedbackPhone() {
  let digits = feedbackPhone.value.replace(/[^0-9]/g, "").slice(0, 11);

  if (digits && digits[0] !== "7") digits = "";

  let formatted = digits ? `+${digits[0]}` : "+";
  if (digits.length > 1) formatted += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 4) formatted += ")";
  if (digits.length > 4) formatted += ` ${digits.slice(4, 7)}`;
  if (digits.length > 7) formatted += ` ${digits.slice(7, 9)}`;
  if (digits.length > 9) formatted += ` ${digits.slice(9, 11)}`;

  feedbackPhone.value = formatted;
}

function validateFeedbackPhone() {
  const value = feedbackPhone.value.trim();
  const digits = value.replace(/[^0-9]/g, "");
  const firstDigit = Number(digits[0]);
  const isValid = value === feedbackPhone.value
    && /^\+7 \(\d{3}\) \d{3} \d{2} \d{2}$/.test(value)
    && digits.length === 11
    && !Number.isNaN(Number(digits))
    && firstDigit === 7;

  setFeedbackError(feedbackPhone, feedbackPhoneError, isValid ? "" : "Введите номер телефона в формате +7 (xxx) xxx xx xx");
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

feedbackPhone.addEventListener("focus", () => {
  if (!feedbackPhone.value) feedbackPhone.value = "+";
});

feedbackPhone.addEventListener("input", () => {
  formatFeedbackPhone();
  if (feedbackPhoneError.textContent) validateFeedbackPhone();
});

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameIsValid = validateFeedbackName();
  const emailIsValid = validateFeedbackEmail();
  const phoneIsValid = validateFeedbackPhone();

  if (!nameIsValid || !emailIsValid || !phoneIsValid) {
    const firstInvalidField = !nameIsValid ? feedbackName : !emailIsValid ? feedbackEmail : feedbackPhone;
    firstInvalidField.focus();
    feedbackStatus.textContent = "";
    return;
  }

  feedbackForm.reset();
  feedbackStatus.textContent = "Спасибо, сообщение получено";
});
