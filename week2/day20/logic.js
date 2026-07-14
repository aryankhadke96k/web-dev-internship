// ==========================================
// Day 20: JavaScript Functions & Conditionals
// Student: Aryan Khadke
// ==========================================

// 1. Reusable Functions with Parameters
function calculateTotal(sub1, sub2, sub3) {
    return sub1 + sub2 + sub3;
}

function calculatePercentage(totalMarks, maxMarks) {
    return (totalMarks / maxMarks) * 100;
}

// Example usage of functions
let myTotal = calculateTotal(85, 90, 88);
let myPercent = calculatePercentage(myTotal, 300);

console.log("Total Marks:", myTotal, "/ 300");
console.log("Average Percentage:", myPercent.toFixed(2) + "%");
console.log("---------------------------------------");

// 2. Conditional Statements (if / else if / else)
function evaluateGrade(percentage) {
    if (percentage >= 85) {
        return "Distinction (A+)";
    } else if (percentage >= 70) {
        return "First Class (A)";
    } else if (percentage >= 50) {
        return "Pass Class (B)";
    } else {
        return "Needs Improvement (F)";
    }
}

console.log("Grade Earned:", evaluateGrade(myPercent));
console.log("---------------------------------------");

// 3. Voting Eligibility Checker Function
function checkVotingEligibility(age) {
    if (age >= 18) {
        console.log("Age " + age + ": Eligible to Vote");
    } else {
        console.log("Age " + age + ": Not Eligible to Vote");
    }
}

checkVotingEligibility(19);
checkVotingEligibility(16);

// 4. Even or Odd Number Check
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log(num + " is an EVEN number.");
    } else {
        console.log(num + " is an ODD number.");
    }
}

checkEvenOdd(24);
checkEvenOdd(17);
