
// Prompt Quizzer - Console Based Quiz

const questions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "Which language makes web pages interactive?",
        answer: "javascript"
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        answer: "//"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    }
];

function runQuiz() {
    let score = 0;

    alert("Welcome to Prompt Quizzer!");

    for (let i = 0; i < questions.length; i++) {
        let userAnswer = prompt(questions[i].question);

        if (userAnswer === null) {
            userAnswer = "";
        }

        userAnswer = userAnswer.trim().toLowerCase();

        if (userAnswer === questions[i].answer) {
            alert("Correct Answer!");
            score++;
        } else {
            alert("Wrong Answer! Correct answer is: " + questions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Score: " + score + " out of " + questions.length);
}

runQuiz();
