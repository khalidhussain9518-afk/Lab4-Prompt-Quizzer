
// Quiz questions
let quizQuestions = [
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
        question: "What is 5 + 5?",
        options: ["8", "10", "12", "15"],
        answer: "10"
    },
    {
        question: "Which language is used for web development?",
        options: ["Java", "Python", "JavaScript", "C++"],
        answer: "JavaScript"
    },
    {
        question: "How many days are there in a week?",
        options: ["5", "6", "7", "8"],
        answer: "7"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

// Show question
function showQuestion() {
    let q = quizQuestions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    document.getElementById("question-number").innerText =
        "Question " + (currentQuestion + 1) + "/5";

    document.getElementById("score").innerText = "Score: " + score;

    document.getElementById("message").innerText = "";
    document.getElementById("next-btn").disabled = true;

    selectedAnswer = "";

    let options = document.getElementById("options");
    options.innerHTML = "";

    for (let i = 0; i < q.options.length; i++) {
        let btn = document.createElement("button");

        btn.innerText = q.options[i];
        btn.className = "option";

        btn.onclick = function() {
            selectedAnswer = q.options[i];

            let allButtons = document.querySelectorAll(".option");

            allButtons.forEach(function(button) {
                button.classList.remove("selected");
            });

            btn.classList.add("selected");

            document.getElementById("next-btn").disabled = false;
        };

        options.appendChild(btn);
    }
}

// Check answer and move to next question
function nextQuestion() {
    if (selectedAnswer === "") {
        return;
    }

    let correctAnswer = quizQuestions[currentQuestion].answer;

    if (selectedAnswer.toLowerCase().trim() ===
        correctAnswer.toLowerCase().trim()) {

        score++;

        document.getElementById("message").innerText = "Correct Answer!";
        document.getElementById("message").style.color = "green";

    } else {
        document.getElementById("message").innerText =
            "Wrong Answer! Correct answer is " + correctAnswer;

        document.getElementById("message").style.color = "red";
    }

    document.getElementById("score").innerText = "Score: " + score;

    document.querySelectorAll(".option").forEach(function(button) {
        button.disabled = true;
    });

    document.getElementById("next-btn").disabled = true;

    setTimeout(function() {
        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

// Show final result
function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("final-score").innerText =
        "Your Score: " + score + " / " + quizQuestions.length;
}

// Restart quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz").classList.remove("hidden");
    document.getElementById("result").classList.add("hidden");

    showQuestion();
}

// Start quiz
showQuestion();
