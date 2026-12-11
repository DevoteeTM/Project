const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  feedbackForm.reset();
  feedbackStatus.textContent = "Спасибо, сообщение получено";
});
