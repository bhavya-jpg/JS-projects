document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");
  const questions = [
    {
      questions: "What is the capital of France?",
      choices: ["Paris", "Madrid", "Berlin", "Rome"],
      answer: "Paris",
    },
    {
      questions: "Whuch planet is known as the Red Planet?",
      choices: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      questions: "who wrote hamlet?",
      choices: [
        "Charles Dickens",
        "Mark Twain",
        "William Shakespeare",
        "Jane Austen",
      ],
      answer: "William Shakespeare",
    },
  ];
  let currentQuestionIndex = 0;
  let score = 0;

  startBtn.addEventListener("click", startQuiz);

  nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  function startQuiz() {
    startBtn.classList.add("hidden"),
      resultContainer.classList.add("hidden"),
      questionContainer.classList.remove("hidden");
    showQuestion();
  }

  function showQuestion() {
    nextBtn.classList.add("hidden");
    questionText.textContent = questions[currentQuestionIndex].questions;
    choicesList.innerHTML = ""; //clear prev choices
    questions[currentQuestionIndex].choices.forEach((choices) => {
      const li = document.createElement("li");
      li.textContent = choices;
      li.addEventListener("click", () => selectAnswer(choices));
      //This arrow function is a “callback function” — it’s a function that will be executed later when the event occurs (in this case, on a click).
      choicesList.appendChild(li);
    });
  }

  function selectAnswer(choice) {
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (choice === correctAnswer) {
      score++;
    }
    nextBtn.classList.remove("hidden");
  }
  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} out of ${questions.length}`;
  }
  restartBtn.addEventListener("click", () => restartQuiz());

  function restartQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    resultContainer.classList.remove("hidden");
    startQuiz();
  }
});
