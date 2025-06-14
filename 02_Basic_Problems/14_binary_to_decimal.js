/*
    Convert Binay to Decimal number.

    🧮 Binary Number: 1 1 0 1,  Output: 13

    We'll label the positions with powers of 2 from right to left:

    | Bit | Power of 2 | Decimal Value |
    |-----|------------|---------------|
    | 1   | 2³ = 8     | 1 × 8 = 8     |
    | 1   | 2² = 4     | 1 × 4 = 4     |
    | 0   | 2¹ = 2     | 0 × 2 = 0     |
    | 1   | 2⁰ = 1     | 1 × 1 = 1     |

    ✍️ Final Breakdown:

        Binary:          1         1         0         1
        Power of 2:    1 x 2³    1 x 2²    0 x 2¹    1 x 2⁰

    Decimal Value = 8 + 4 + 0 + 1 = 13 (Output)
*/

const binaryToDecimal = (binarNum) => {
    let ans = 0, multiply = 1;

    while (binarNum > 0) {
        rem = binarNum % 10;
        binarNum = Math.floor(binarNum / 10);

        ans = (rem * multiply) + ans;
        multiply = multiply * 2;
    }

    return ans;
};
console.log(binaryToDecimal(1101));