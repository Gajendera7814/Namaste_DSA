/* 
    Problem Statement - Swapping two numbers without using a third variable. 
*/

/*<--------------- Using Arithmetic Operators --------------->*/

let a = 5, b = 3;

a = a + b;  // a = 8
b = a - b;  // b = 5
a = a - b;  // a = 3

console.log(a, b); // Output: 3, 5


/*<------------------- Using Bitwise XOR --------------------->*/

let x = 5, y = 3;

x = x ^ y; // 101 ^ 011 --> 110 (6)
y = x ^ y; // 110 ^ 011 --> 101 (5)
x = x ^ y; // 110 ^ 101 --> 011 (3)

console.log(x, y); // Output: 3, 5