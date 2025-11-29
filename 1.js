const quiz = [
    { question: "What does HTML stand for?", answer: "hypertext markup language" },
    { question: "Which language is used to style web pages?", answer: "css" },
    { question: "What tag is used to display an image in HTML?", answer: "<img>" },
    { question: "Which language is used to add interactivity to a website?", answer: "javascript" },
    { question: "What does CSS stand for?", answer: "cascading style sheets" }
];

let score = 0;

for (let i = 0; i < quiz.length; i++) {
    let userAnswer = prompt(quiz[i].question).trim().toLowerCase();
    if (userAnswer === quiz[i].answer.toLowerCase()) {
        score++;
        alert("Correct!");
    } else {
        alert("Wrong! The correct answer is: " + quiz[i].answer);
    }
}

alert("Quiz finished! Your score is: " + score + " / " + quiz.length);
