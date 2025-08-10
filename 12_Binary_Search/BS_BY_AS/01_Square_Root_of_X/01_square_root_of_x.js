/*
    Sqrt(x) || Square Root of X     Leetcode Problem - 69
    <------------------------->     <-------------------->

    Given a non-negative integer x, return the square root of x rounded down to the nearest integer. 
    The returned integer should be non-negative as well.

    You must not use any built-in exponent function or operator.

    For example, do not use pow(x, 0.5) in c++ or x  0.5 in python.
    

    Example 1:

        Input: x = 4,  Output: 2
        Explanation: The square root of 4 is 2, so we return 2.

    Example 2:

        Input: x = 8,  Output: 2
        Explanation: The square root of 8 is 2.82842..., and since we round it down to the nearest integer, 2 is returned.
*/

/*
    Approach :-

    - If x is 0 or 1, return x.
    - Set the binary search range: l = 2, r = floor(x / 2).
    - Use binary search to find the greatest number m such that m * m ≤ x.
    - If m * m === x, return m.
    - If m * m > x, search left side.
    - If m * m < x, search right side.
    - Return r as the floor square root.
*/

/*
    🔁 Step 1 – Initial check:


        🔸 if (x < 2) return x;

        🔸 x = 4, 4 < 2 is false → continue.


    🔁 Step 2 – Initialize variables:

        start = 2;
        end = Math.floor(4 / 2) = 2;

        🔸 So: start = 2, end = 2


    🔁 Step 3 – First loop iteration:
        
        🔸 Condition: start <= end → 2 <= 2 → true.

            mid = Math.floor((2 + 2) / 2) = Math.floor(4 / 2) = 2

        🔸 Check:

            if (x === mid * mid)
            if (4 === 2 * 2) → if (4 === 4) → true

            Condition is true → return mid, which is 2.


    🔁 Step 4 – Output:
    
        console.log(mySqrt(4)) prints 2.


    ✅ Final Answer: Output is 2.
*/

const mySqrt = (x) => {
    if (x < 2) return x;
    let start = 2;
    let end = Math.floor(x / 2);

    while (start <= end) {
        let mid = start + Math.floor((end - start) / 2);
        if (x === mid * mid) {
            return mid;
        } else if (x < mid * mid) {
            end = mid - 1;
        } else {
            start = mid + 1;
        }
    }

    return end;
};
console.log(mySqrt(4)); // Output: 2
console.log(mySqrt(8)); // Output: 2

/*
    ⏱️ Time Complexity: O(log x)

        - The algorithm does a binary search between 2 and x / 2.
        - Each iteration cuts the search range in half.

        📌 Number of iterations ≈ log₂(x/2) → O(log x).

    🧠 Space Complexity: O(1)

        - Uses only a few variables (start, end, mid) regardless of x.
        - No extra data structures.
*/