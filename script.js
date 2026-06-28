const quizData = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "define"],
        answer: "var"
    },
    {
        question: "Which method is used to select an element by its ID?",
        options: ["querySelector()", "getElementById()", "getElementsByClassName()", "selectById()"],
        answer: "getElementById()"
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        answer: "Netscape"
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Model",
            "Document Oriented Module",
            "Desktop Object Manager"
        ],
        answer: "Document Object Model"
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: ["hover", "submit", "click", "change"],
        answer: "click"
    },
    {
        question: "Which method adds an element at the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()"
    },
    {
        question: "What will typeof [] return?",
        options: ["array", "object", "list", "undefined"],
        answer: "object"
    },
    {
        question: "Which method converts JSON into a JavaScript object?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.objectify()"],
        answer: "JSON.parse()"
    },
    {
        question: "Which symbol is used for strict equality comparison?",
        options: ["==", "===", "!=", "="],
        answer: "==="
    },
    {
        question: "Which function is used to execute code repeatedly after a fixed interval?",
        options: ["setTimeout()", "setInterval()", "repeat()", "loop()"],
        answer: "setInterval()"
    }
];

let score = document.querySelector("#count");
let con = document.querySelector("#conditions");
let acc = document.querySelector("#accept");
let welcome = document.querySelector("#welcomescreen");
let questionpage = document.querySelector("#questionpage");
let questions = document.querySelector("#questions");
let noofquestions = document.querySelector("#options");
let start = document.querySelector("#start");
let back = document.querySelector("#backpage");
let next = document.querySelector("#next");
let options = document.querySelectorAll(".options");

let currentQuestion = 0;
let totalQuestions = 0;
let marks = 0;
let answered = false;

score.textContent = marks;

// Enable Start button
function checkBoxes() {
    totalQuestions = Number(noofquestions.value);

    if (con.checked && acc.checked && totalQuestions > 0) {
        start.disabled = false;
    } else {
        start.disabled = true;
    }
}

con.addEventListener("change", checkBoxes);
acc.addEventListener("change", checkBoxes);
noofquestions.addEventListener("change", checkBoxes);

// Load Question
function loadQuestion() {

    answered = false;

    let q = quizData[currentQuestion];

    questions.textContent = q.question;

    options.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.disabled = false;
        btn.style.backgroundColor = "";
    });
}

// Check Answer
options.forEach(btn => {

    btn.addEventListener("click", function () {

        if (answered) return;

        answered = true;

        let selected = this.textContent;
        let correct = quizData[currentQuestion].answer;

        options.forEach(button => {

            button.disabled = true;

            if (button.textContent === correct) {
                button.style.backgroundColor = "green";
            }

            if (
                button.textContent === selected &&
                selected !== correct
            ) {
                button.style.backgroundColor = "red";
            }
        });

        if (selected === correct) {
            marks++;
            score.textContent = marks;
        }
    });
});

// Start Quiz
start.addEventListener("click", function () {

    currentQuestion = 0;
    marks = 0;
    score.textContent = marks;

    welcome.hidden = true;
    questionpage.hidden = false;

    loadQuestion();
});

// Next Question
next.addEventListener("click", function () {

    if (!answered) {
        alert("Please select an option first.");
        return;
    }

    currentQuestion++;

    if (currentQuestion < totalQuestions) {
        loadQuestion();
    } else {

        alert(
            `Quiz Finished!\nYour Score: ${marks}/${totalQuestions}`
        );

        welcome.hidden = false;
        questionpage.hidden = true;
    }
});

// Back Button
back.addEventListener("click", function () {

    let confirmBack = confirm(
        "You will lose all your progress. Continue?"
    );

    if (confirmBack) {

        welcome.hidden = false;
        questionpage.hidden = true;

        currentQuestion = 0;
        marks = 0;
        score.textContent = marks;
    }
});