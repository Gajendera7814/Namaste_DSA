/*
    Least Common Multiple (L.C.M)
    <---------------------------->

    The Least Common Multiple (LCM) of two integers is the smallest positive integer that is perfectly divisible by both integers.

    For example, the LCM of 6 and 8 is 24.

    --> LCM of two numbers = Product of two numbers ÷ HCF of two numbers.
    --> LCM(a, b) = (a * b) / GCD(a, b)
    --> Where GCD(a, b) represents the Greatest Common Divisor of the two numbers.

    2 | 6, 8
    ------------
    2 | 3, 4
    ------------
        3, 2

    L.C.M = 2 * 2 * 3 * 2 = 24
       
*/

/*
    ✅ Efficient Formula to Find LCM

    You can use this formula: LCM(a, b) = (a * b) / GCD(a, b)
*/

const GCD = (n1, n2) => {
    let gcd = 1;
    let min = Math.min(n1, n2);

    for (let i = 1; i <= min; i++) {
        if (n1 % i == 0 && n2 % i == 0) {
            gcd = i;
        }
    }
    return gcd;
};

const LCM = (n1, n2) => {
    const gcd = GCD(n1, n2);
    return (n1 * n2) / gcd;
};

console.log(LCM(6, 8));  // Output: 24
console.log(LCM(9, 12)); // Output: 36

/*
    📌 Explanation: For (6, 8)

    * GCD = 2
    * LCM = (6 × 8) / 2 = 48 / 2 = 24
*/