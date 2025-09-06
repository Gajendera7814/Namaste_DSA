/*
    Reverse Integer      Leetcode Problem - 7
    <-------------->     <------------------>
    
    Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go 
    outside the signed 32-bit integer range [-231, 231 - 1], then return 0.

    Example 1:

        Input: x = 123, Output: 321

    Example 2:

        Input: x = -123, Output: -321

    Example 3:

        Input: x = 120, Output: 21
*/

/*
    lastDigit = num % 10;
    removeLastDigit = num / 10;
*/

const reverseInteger = (num) => {
    let rev = 0;
    let copyNum = num;

    num = Math.abs(num);

    while (num > 0) {
        let rem = num % 10;
        rev = (10 * rev) + rem;
        num = Math.floor(num / 10);
    }
    
    let limit = Math.pow(2, 31);
    if (rev < -limit || rev > (limit - 1)) return 0;

    return (copyNum < 0) ? -rev : rev;
};
console.log(reverseInteger(123));
console.log(reverseInteger(-123));
console.log(reverseInteger(120));