const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");
const feedbackMessage = document.querySelector("#feedback-message");
const feedbackMessageCount = document.querySelector("#feedback-message-count");

function updateFeedbackMessageCount() {
  feedbackMessageCount.textContent = `${feedbackMessage.value.length}/300`;
}

feedbackMessage.addEventListener("input", updateFeedbackMessageCount);
updateFeedbackMessageCount();

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  feedbackForm.reset();
  feedbackStatus.textContent = "Спасибо, сообщение получено";
});
