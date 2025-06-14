/*
    Leap Year
    <-------->

    You are given an Integer n. Return true if It is a Leap Year otherwise return false.

    Example: 1

        Input: n = 2004,  Output: true

        Explanation: 2004 is not divisible by 100 and is divisible by 4 so its a leap year
        
    Example: 2

        Input: n = 2021,  Output: false

        Explanation: 2021 is not divisible by 100 and is also not divisible by 4 so its not a leap year
*/

/*
    Leap Year Rules:

    1. A year is a leap year if it is divisible by 400.
    2. A year is NOT a leap year if it is divisible by 100 but NOT divisible by 400.
    3. A year is a leap year if it is divisible by 4 but NOT divisible by 100.
*/


const leapYear = (n) => {
    if (n % 400 === 0) return "Leap Year";

    else if (n % 4 === 0 && n % 100 != 0) return "Leap Year";

    else return "Not Leap Year";
};
console.log(leapYear(1600));
console.log(leapYear(2021));
console.log(leapYear(2014));
console.log(leapYear(2024));