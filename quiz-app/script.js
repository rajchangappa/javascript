import { Quiz_data } from "./quiz-data.js";

const quizQuestions = Quiz_data[0];
const quizStartControl = document.querySelector("#quiz-experience-started");
const quizQuestionScreen = document.querySelector(".quiz-question-screen");
const quizQuestionCard = document.querySelector(".question-card");
const quizProgressBar = document.querySelector(".quiz-progress-track");
const quizProgressBarFill = quizProgressBar.querySelector("span");
const quizQuestionCategory =
  quizQuestionCard.querySelector(".question-category");
const quizQuestionTitle = quizQuestionCard.querySelector(
  "#quiz-question-title",
);
const quizAnswerOptions = quizQuestionCard.querySelector(".answer-options");
const quizAnswerFeedback = quizQuestionCard.querySelector(".answer-feedback");
const quizFeedbackTitle = quizAnswerFeedback.querySelector(".feedback-title");
const quizFeedbackDescription = quizAnswerFeedback.querySelector(
  ".feedback-description",
);
const quizCurrentQuestionNumber = document.querySelector(
  ".question-count strong",
);
const quizTotalQuestionCount = document.querySelector(".question-count span");
const quizNextQuestionButton = quizAnswerFeedback.querySelector(
  ".next-question-button",
);
const quizRestartButton = document.querySelector(".quiz-restart-button");
const quizFinalScore = document.querySelector("#quiz-final-score");

let currentQuestionIndex = 0;
let correctAnswerCount = 0;

function renderQuestion() {
  const question = quizQuestions[currentQuestionIndex];

  quizQuestionCategory.textContent = question.category;
  quizQuestionTitle.textContent = question.question;

  quizCurrentQuestionNumber.textContent = String(
    currentQuestionIndex + 1,
  ).padStart(2, "0");
  quizTotalQuestionCount.textContent = `of ${String(quizQuestions.length).padStart(2, "0")}`;
  quizProgressBar.setAttribute("aria-valuemax", String(quizQuestions.length));
  quizProgressBar.setAttribute(
    "aria-valuenow",
    String(currentQuestionIndex + 1),
  );

  quizProgressBarFill.style.width = `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;
  quizFeedbackTitle.textContent = "";
  quizFeedbackDescription.textContent = "";
  quizNextQuestionButton.textContent =
    currentQuestionIndex === quizQuestions.length - 1
      ? "Finish quiz →"
      : "Next question →";

  const answerOptions = question.options.map((option, optionIndex) => {
    const optionContainer = document.createElement("div");
    const answerInput = document.createElement("input");
    const answerLabel = document.createElement("label");
    const answerLetter = document.createElement("span");
    const answerText = document.createElement("span");
    const answerStatus = document.createElement("span");
    const answerId = `question-${question.id}-answer-${optionIndex}`;

    optionContainer.className = "answer-option";
    answerInput.type = "radio";
    answerInput.name = `question-${question.id}`;
    answerInput.id = answerId;
    answerInput.value = option;
    answerLabel.htmlFor = answerId;
    answerLetter.className = "answer-letter";
    answerLetter.textContent = String.fromCharCode(65 + optionIndex);
    answerText.className = "answer-text";
    answerText.textContent = option;
    answerStatus.className = "answer-status";
    answerStatus.setAttribute("aria-hidden", "true");

    answerLabel.append(answerLetter, answerText, answerStatus);
    optionContainer.append(answerInput, answerLabel);
    return optionContainer;
  });

  quizAnswerOptions.replaceChildren(...answerOptions);
}

function confirmAnswer(selectedInput) {
  const question = quizQuestions[currentQuestionIndex];
  const answerInputs = quizAnswerOptions.querySelectorAll(
    'input[type="radio"]',
  );
  const correctAnswerInput = [...answerInputs].find(
    (input) => input.value === question.correctAnswer,
  );

  if (!correctAnswerInput) {
    throw new Error(
      `The correct answer for question ${question.id} is missing from its options.`,
    );
  }

  answerInputs.forEach((input) => {
    input.disabled = true;
  });
  correctAnswerInput
    .closest(".answer-option")
    .classList.add("answer-option-correct");

  const isCorrect = selectedInput.value === question.correctAnswer;
  if (isCorrect) {
    correctAnswerCount += 1;
  }

  quizFeedbackTitle.textContent = isCorrect ? "That's right!" : "Not quite.";
  quizFeedbackDescription.textContent = `The correct answer is ${question.correctAnswer}.`;
}

quizStartControl.addEventListener("change", () => {
  if (!quizStartControl.checked) {
    return;
  }

  currentQuestionIndex = 0;
  correctAnswerCount = 0;
  quizQuestionScreen.classList.remove("is-complete");
  quizQuestionScreen.setAttribute("aria-labelledby", "quiz-question-title");
  renderQuestion();
});

quizAnswerOptions.addEventListener("change", (event) => {
  if (
    event.target instanceof HTMLInputElement &&
    event.target.matches('input[type="radio"]') &&
    event.target.checked
  ) {
    confirmAnswer(event.target);
  }
});

quizNextQuestionButton.addEventListener("click", () => {
  if (currentQuestionIndex === quizQuestions.length - 1) {
    quizFinalScore.textContent = String(
      Math.round((correctAnswerCount / quizQuestions.length) * 100),
    );
    quizQuestionScreen.classList.add("is-complete");
    quizQuestionScreen.setAttribute("aria-labelledby", "quiz-completion-title");
    return;
  }

  currentQuestionIndex += 1;
  renderQuestion();
});

quizRestartButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  correctAnswerCount = 0;
  quizQuestionScreen.classList.remove("is-complete");
  quizStartControl.checked = false;
});
