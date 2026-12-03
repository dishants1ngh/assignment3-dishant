// (a) Variables: student name and marks in three subjects (out of 100)
var studentName = "Dishant Singh";
var subject1 = 85;
var subject2 = 78;
var subject3 = 92;

// (b) Arithmetic operators: total and percentage
var total = subject1 + subject2 + subject3;
var percentage = (total / 300) * 100;

console.log("Student Name: " + studentName);
console.log("Total Marks: " + total + " / 300");
console.log("Percentage: " + percentage.toFixed(2) + "%");

// (c) if / else if / else: grade
var grade;
if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}
console.log("Grade: " + grade);

// (d) Comparison + logical operators: scholarship eligibility
if (percentage > 80 && subject1 > 60 && subject2 > 60 && subject3 > 60) {
  console.log("Eligible for scholarship");
} else {
  console.log("Not eligible for scholarship");
}

// (e) for loop: even numbers from 1 to 20 and their sum
var sum = 0;
console.log("Even numbers from 1 to 20:");
for (var i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
    sum += i;
  }
}
console.log("Sum of even numbers: " + sum);
