/*
    Armstrong Numbers    Leetcode Problem
    <---------------->   <--------------->

    You are given a 3-digit number n, Find whether it is an Armstrong number or not.

    An Armstrong number of three digits is a number such that the sum of the cubes of its digits is equal to the number itself. 
    371 is an Armstrong number since (3 ^ 3 + 7 ^ 3 + 1 ^ 3) = (27 + 343 + 1) = 371. 

    Example - 1

        Input: n = 153,  Output: true

        Explanation: 153 is an Armstrong number since (1 ^ 3 + 5 ^ 3 + 3 ^ 3) = (1 + 125 + 27) = 153. 
    
    Example - 2

        Input: n = 372,  Output: false
        
        Explanation: 372 is not an Armstrong number since (3 ^ 3 + 7 ^ 3 + 2 ^ 3) = (27 + 343 + 8) = 378.

    Example - 3

        Input: n = 100,  Output: false

        Explanation: 100 is not an Armstrong number since (1 ^ 3 + 0 ^ 3 + 0 ^ 3) = (1 + 0 + 0) = 1. 
*/

const armstrongNumber = (num) => {
    let sum = 0;
    let numCopy = num;

    const numDigits = num.toString().length;

    while (num > 0) {
        let lastDigit = num % 10;
        sum += Math.pow(lastDigit, numDigits);
        num = Math.floor(num / 10);
    }

    return numCopy === sum;

    return numCopy === sum ? "Armstrong Number" : "Not Armstrong Number";
};
console.log(armstrongNumber(153)); // Output: true
console.log(armstrongNumber(372)); // Output: false
console.log(armstrongNumber(100)); // Output: false