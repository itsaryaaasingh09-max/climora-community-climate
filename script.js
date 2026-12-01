
document.addEventListener("DOMContentLoaded", function () {

    // ===== CLIMATE QUIZ =====

    const questions = [
        {
            question: "What is a major cause of climate change?",
            options: [
                "Burning fossil fuels",
                "Planting trees",
                "Saving water",
                "Recycling paper"
            ],
            correct: 0,
            explanation: "Burning fossil fuels releases greenhouse gases."
        },
        {
            question: "Which action helps conserve water?",
            options: [
                "Leaving taps running",
                "Rainwater harvesting",
                "Throwing waste into rivers",
                "Washing unnecessarily"
            ],
            correct: 1,
            explanation: "Rainwater harvesting collects rainwater for future use."
        },
        {
            question: "What helps reduce urban heat?",
            options: [
                "Cutting trees",
                "More concrete surfaces",
                "Planting trees and green spaces",
                "Burning garbage"
            ],
            correct: 2,
            explanation: "Trees provide shade and help cool urban areas."
        },
        {
            question: "What should we do with recyclable waste?",
            options: [
                "Mix it with all garbage",
                "Burn it",
                "Throw it outside",
                "Separate it for recycling"
            ],
            correct: 3,
            explanation: "Waste separation helps recycling and reduces landfill waste."
        },
        {
            question: "What makes a community climate-resilient?",
            options: [
                "Ignoring warnings",
                "Preparedness and awareness",
                "Wasting resources",
                "Removing green spaces"
            ],
            correct: 1,
            explanation: "Prepared communities can respond better to climate risks."
        }
    ];

    let current = 0;
    let score = 0;
    let answered = false;

    const quizBox = document.getElementById("quizBox");

    if (!quizBox) {
        console.error("Quiz box not found in HTML.");
        return;
    }

    function showQuestion() {
        const q = questions[current];

        const counter = document.getElementById("questionCounter");
        const scoreDisplay = document.getElementById("quizScore");
        const progress = document.getElementById("quizProgress");
        const questionText = document.getElementById("questionText");
        const answerButtons = document.getElementById("answerButtons");
        const feedback = document.getElementById("quizFeedback");
        const nextButton = document.getElementById("nextQuestion");

        if (!questionText || !answerButtons || !nextButton) {
            console.error("Quiz HTML elements are missing.");
            return;
        }

        answered = false;

        if (counter) {
            counter.textContent =
                "QUESTION " + (current + 1) + " / " + questions.length;
        }

        if (scoreDisplay) {
            scoreDisplay.textContent = "Score: " + score;
        }

        if (progress) {
            progress.style.width =
                (current / questions.length * 100) + "%";
        }

        questionText.textContent = q.question;
        answerButtons.innerHTML = "";

        if (feedback) {
            feedback.textContent = "";
        }

        nextButton.disabled = true;
        nextButton.textContent =
            current === questions.length - 1
            ? "See Results →"
            : "Next Question →";

        q.options.forEach(function (option, index) {
            const button = document.createElement("button");

            button.type = "button";
            button.textContent = option;
            button.className = "answer-btn";

            button.addEventListener("click", function () {
                checkAnswer(index);
            });

            answerButtons.appendChild(button);
        });
    }

    function checkAnswer(selected) {
        if (answered) return;

        answered = true;

        const q = questions[current];
        const buttons = document.querySelectorAll("#answerButtons button");

        buttons.forEach(function (button, index) {
            button.disabled = true;

            if (index === q.correct) {
                button.classList.add("correct");
            }

            if (index === selected && selected !== q.correct) {
                button.classList.add("incorrect");
            }
        });

        if (selected === q.correct) {
            score++;

            const feedback = document.getElementById("quizFeedback");
            if (feedback) {
                feedback.textContent = "Correct! " + q.explanation;
            }
        } else {
            const feedback = document.getElementById("quizFeedback");
            if (feedback) {
                feedback.textContent = "Not quite. " + q.explanation;
            }
        }

        const scoreDisplay = document.getElementById("quizScore");
        if (scoreDisplay) {
            scoreDisplay.textContent = "Score: " + score;
        }

        const nextButton = document.getElementById("nextQuestion");
        if (nextButton) {
            nextButton.disabled = false;
        }
    }

    function showResults() {
        quizBox.innerHTML = "";

        const percentage = (score / questions.length) * 100;

        let message;

        if (score === 5) {
            message = "Outstanding! You're a Climate Champion!";
        } else if (score >= 3) {
            message = "Great job! You have good climate awareness.";
        } else {
            message = "Good start! Keep learning about climate solutions.";
        }

        quizBox.innerHTML = `
            <div class="quiz-result">
                <h2>Quiz Completed!</h2>
                <h3>Your Score: ${score} / 5</h3>
                <p>${message}</p>
                <button type="button" id="restartQuiz"
                    class="primary-button">
                    Restart Quiz
                </button>
            </div>
        `;

        document.getElementById("restartQuiz").addEventListener(
            "click",
            restartQuiz
        );
    }

    function restartQuiz() {
        current = 0;
        score = 0;
        answered = false;

        quizBox.innerHTML = `
            <div class="quiz-topline">
                <span id="questionCounter">QUESTION 01 / 05</span>
                <span id="quizScore">Score: 0</span>
            </div>

            <div class="quiz-progress-track">
                <div id="quizProgress"></div>
            </div>

            <h3 id="questionText"></h3>

            <div id="answerButtons" class="answer-buttons"></div>

            <p id="quizFeedback" class="quiz-feedback"></p>

            <button id="nextQuestion" type="button"
                class="primary-button" disabled>
                Next Question →
            </button>
        `;

        attachNextButton();
        showQuestion();
    }

    function attachNextButton() {
        const nextButton = document.getElementById("nextQuestion");

        if (nextButton) {
            nextButton.addEventListener("click", nextStep);
        }
    }

    function nextStep() {
        if (!answered) return;

        if (current < questions.length - 1) {
            current++;
            showQuestion();
        } else {
            showResults();
        }
    }

    attachNextButton();
    showQuestion();

    console.log("CLIMORA Quiz initialized successfully!");

});
// CLIMORA Checklist Progress
const checklist = document.getElementById("checklist");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

if (checklist && progressText && progressFill) {
    const checkboxes = checklist.querySelectorAll('input[type="checkbox"]');

    function updateChecklistProgress() {
        const total = checkboxes.length;
        const completed = checklist.querySelectorAll('input[type="checkbox"]:checked').length;
        const percentage = Math.round((completed / total) * 100);

        progressText.textContent = percentage + "%";
        progressFill.style.width = percentage + "%";
    }

    checkboxes.forEach(function (checkbox) {
        checkbox.addEventListener("change", updateChecklistProgress);
    });

    updateChecklistProgress();
}


    