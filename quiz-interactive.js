
const quizQuestions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
        answer: "Delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Venus", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: "CSS"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["print", "let", "echo", "display"],
        answer: "let"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

function showQuestion() {
    const question = quizQuestions[currentQuestion];

    document.getElementById("question").textContent = question.question;
    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    document.getElementById("score").textContent = `Score: ${score}`;
    document.getElementById("progress").style.width =
        `${(currentQuestion / quizQuestions.length) * 100}%`;

    document.getElementById("feedback").textContent = "";
    document.getElementById("next-btn").disabled = true;
    selectedAnswer = "";

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    question.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.className = "option-btn";

        button.onclick = function () {
            if (selectedAnswer !== "") return;

            selectedAnswer = option;

            document.querySelectorAll(".option-btn").forEach(btn => {
                btn.disabled = true;
            });

            button.classList.add("selected");

            if (option === question.answer) {
                score++;
                document.getElementById("feedback").textContent =
                    "Correct Answer!";
                document.getElementById("feedback").style.color = "green";
            } else {
                document.getElementById("feedback").textContent =
                    `Wrong Answer! Correct answer: ${question.answer}`;
                document.getElementById("feedback").style.color = "red";
            }

            document.getElementById("score").textContent = `Score: ${score}`;
            document.getElementById("next-btn").disabled = false;
        };

        optionsDiv.appendChild(button);
    });
}

function nextQuestion() {
    if (selectedAnswer === "") return;

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("progress").style.width = "100%";

    document.getElementById("final-score").textContent =
        `Your Score: ${score} out of ${quizQuestions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = "";

    document.getElementById("quiz").classList.remove("hidden");
    document.getElementById("result").classList.add("hidden");

    showQuestion();
}

showQuestion();
