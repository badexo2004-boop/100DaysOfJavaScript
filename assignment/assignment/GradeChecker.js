const prompt = require("prompt-sync")();
function findAverage(numbers) {
    let total = 0;
    for (let index = 0; index < numbers.length; index++) {
        total = total + numbers[index];
    }

    return total / numbers.length;
}
let numberOfStudents = Number(prompt("Enter number of students: "));
let numberOfQuizzes = Number(prompt("Enter number of quizzes: "));

let scores = [];

for (let studentIndex = 0; studentIndex < numberOfStudents; studentIndex++) {
    console.log("--- Student " + (studentIndex + 1) + " ---");

    let studentScores = [];

    for (let quizIndex = 0; quizIndex < numberOfQuizzes; quizIndex++) {
        let score = Number(prompt("Score for Quiz " + (quizIndex + 1) + ": "));

        while (score < 0 || score > 100) {
            score = Number(prompt("Invalid! Enter score between 0 and 100: "));
        }

        studentScores.push(score);
    }

    scores.push(studentScores);
}
console.log("========== QUIZ GRADE REPORT ==========");
console.log("");

let header = "STUDENT     ";
for (let quizIndex = 0; quizIndex < numberOfQuizzes; quizIndex++) {
    header = header + "QUIZ" + (quizIndex + 1) + "  ";
}
header = header + "AVERAGE";
console.log(header);
console.log("--------------------------------------");

for (let studentIndex = 0; studentIndex < numberOfStudents; studentIndex++) {
    let row = "Student " + (studentIndex + 1) + "    ";

    for (let quizIndex = 0; quizIndex < numberOfQuizzes; quizIndex++) {
        row = row + scores[studentIndex][quizIndex] + "   ";
    }

    let studentAverage = findAverage(scores[studentIndex]);
    row = row + studentAverage;
    console.log(row);
}
console.log("--------------------------------------");
console.log("");

let bestAverage = -1;
let bestQuiz = 0;

let quizLine = "Quiz averages:  ";
for (let quizIndex = 0; quizIndex < numberOfQuizzes; quizIndex++) {

    let quizScores = [];

    for (let studentIndex = 0; studentIndex < numberOfStudents; studentIndex++) {
        quizScores.push(scores[studentIndex][quizIndex]);
    }

    let quizAverage = findAverage(quizScores);
    quizLine = quizLine + "QUIZ" + (quizIndex + 1) + ": " + quizAverage + "  ";

    if (quizAverage > bestAverage) {
        bestAverage = quizAverage;
        bestQuiz = quizIndex + 1;
    }
}
console.log(quizLine);
console.log("Best quiz: Quiz " + bestQuiz + " (average " + bestAverage + ")");
