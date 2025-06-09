/* 
    Function to Check Voting Eligibility by Age

    Problem Statement - Write a function that accepts a person’s age and prints whether the person is:

    "Invalid input" if the age is less than 1.
    "Not eligible to vote" if the age is less than 18.
    "Eligible to vote" if the age is 18 or above.
*/

function eligibilityToVote(age) {
    if(age < 0) {
        return "Invalid input";
    } else if(age > 18) {
        return "Eligible to vote";
    } else {
        return "Not eligible to vote";
    }
};
console.log(eligibilityToVote(-12));
console.log(eligibilityToVote(14));
console.log(eligibilityToVote(34));




/* How to Check if a Number is Even or Odd. */

function checkEvenOdd(num) {
    if(num === 1) {
        return "Not even nor Odd";
    } else if(num % 2 === 0) {
        return "Even Number";
    } else {
        return "Odd Number";
    }
};
console.log(checkEvenOdd(1));
console.log(checkEvenOdd(-10));
console.log(checkEvenOdd(16));
console.log(checkEvenOdd(37));