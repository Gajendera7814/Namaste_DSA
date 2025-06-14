/*
    Convert Decimal to Binay number.

    Input: 13, Output: 1 1 0 1


    2 | 13   Rem
    -------------
    2 |  6  | 1
    -------------
    2 |  3  | 0
    -------------
    2 |  1  | 1
    ------------- 
         0  | 1 

    Reverse --> 1 1 0 1 (Output)
*/

const decimalToBinary = (num) => {
    let ans = 0, multiply = 1;

    while (num > 0) {
        let rem = num % 2;
        num = Math.floor(num / 2);
        ans = rem * multiply + ans;
        multiply = multiply * 10;
    }

    return ans;
};
console.log(decimalToBinary(13));