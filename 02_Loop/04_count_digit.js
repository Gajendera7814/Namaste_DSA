/*
    Write a function that returns the count of digits in a number.

    Input: 259,  Output: 3
*/

function digitCount(num) {
    if(num === 0) return 1;
    let count = 0;

    /* converting negative numbers to positive */
    num = Math.abs(num);

    while(num > 0) {
        num = Math.floor(num / 10);
        count++;
    }

    return count;
};
console.log(digitCount(259));
console.log(digitCount(0));
console.log(digitCount(-245));