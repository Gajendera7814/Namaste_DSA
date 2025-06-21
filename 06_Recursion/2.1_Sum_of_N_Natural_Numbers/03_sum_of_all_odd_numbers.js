/*
    Sum of all odd numbers in an array.
*/

/*
    ✅ Recursive Diagram

    oddSum(5) → arr[5] = 7 (odd)
    └── 7 + oddSum(4) → arr[4] = 6 (even)
        └── 0 + oddSum(3) → arr[3] = 3 (odd)
                └── 3 + oddSum(2) → arr[2] = 0 (even)
                    └── 0 + oddSum(1) → arr[1] = 2 (even)
                            └── 0 + oddSum(0) → arr[0] = 5 (odd)
                                └── 5  (Base case)

    Total: 7 + 0 + 3 + 0 + 0 + 5 = 15
*/

const arr = [5, 2, 0, 3, 6, 7];

const oddSum = (n) => {
    let isOdd = (arr[n] % 2 !== 0);

    if (n === 0) {
        return isOdd ? arr[n] : 0;
    }

    return (isOdd ? arr[n] : 0) + oddSum(n - 1);
};
let n = arr.length - 1;
console.log(oddSum(n));  // Output: 15



/*
    ⏱ Time Complexity: O(n)

    The function makes one recursive call per element in the array (from n down to 0).
        
        Each call performs:

        - A modulus operation: arr[n] % 2
        - A conditional check
        - A single addition
        - So, total work is linear in n.

        👉 Time = O(n)

    🧠 Space Complexity: O(n)

        - Each recursive call is added to the call stack.
        - The deepest recursion goes from n to 0, so there are n + 1 stack frames.
        - No extra space is used aside from call stack.

        👉 Space = O(n)
*/