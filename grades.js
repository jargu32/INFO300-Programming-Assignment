var readLineSync = require('readline-sync');

// get current average
var currentAverage = readLineSync.questionFloat("Enter your current average: ");

while (currentAverage < 0 || currentAverage > 100) {
    console.log("Invalid average. Must be between 0 and 100.");
    currentAverage = readLineSync.questionFloat("Enter your current average: ");
}

// get number of test scenarios
var numTests = readLineSync.questionInt("How many final exam scores do you want to test? ");

for (var i = 0; i < numTests; i++) {

    var finalExam = readLineSync.questionFloat("\nEnter final exam score: ");

    while (finalExam < 0 || finalExam > 100) {
        console.log("Invalid score. Must be between 0 and 100.");
        finalExam = readLineSync.questionFloat("Enter final exam score: ");
    }

    var finalAverage = (currentAverage * 0.75) + (finalExam * 0.25);

    var letterGrade = "";

    if (finalAverage > 89.5) {
        letterGrade = "A";
    } else if (finalAverage > 79.5) {
        letterGrade = "B";
    } else if (finalAverage > 69.5) {
        letterGrade = "C";
    } else if (finalAverage > 59.5) {
        letterGrade = "D";
    } else {
        letterGrade = "F";
    }

    var change = "";

    if (finalAverage > currentAverage) {
        change = "Improved";
    } else if (finalAverage < currentAverage) {
        change = "Declined";
    } else {
        change = "Stayed the same";
    }

    console.log("\nFinal Exam Score: " + finalExam);
    console.log("Final Course Average: " + finalAverage.toFixed(2));
    console.log("Letter Grade: " + letterGrade);
    console.log("Result: " + change);
}