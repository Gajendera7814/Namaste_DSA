/*
    Power of Two    Leetcode Problem
    <----------->   <--------------->

    Given an integer n, return true if it is a power of two. Otherwise, return false.

    An integer n is a power of two, if there exists an integer x such that n == 2 ^ x.

    Example 1:

        Input: n = 1,  Output: true

        Explanation: 20 = 1

    Example 2:

        Input: n = 16,  Output: true

        Explanation: 24 = 16

    Example 3:

        Input: n = 3,  Output: false
*/

/*
    🌳 Recursive Tree for isPowerOfTwo(3)

    isPowerOfTwo(3)
    └── 3 is not divisible by 2 → return false

    Output: false
*/

/*
    🌳 Recursive Tree for isPowerOfTwo(16)

    isPowerOfTwo(16)
    └── isPowerOfTwo(8)
        └── isPowerOfTwo(4)
            └── isPowerOfTwo(2)
                └── isPowerOfTwo(1)
                    └── return true (Base case)

    Output: true
*/

const isPowerOfTwo = (n) => {
    if (n == 1) return true;

    else if (n < 1 || (n % 2 != 0)) return false;

    return isPowerOfTwo(n / 2);
};
console.log(isPowerOfTwo(3));
console.log(isPowerOfTwo(16));

/*
    ⏱ Time Complexity: O(log n)

        - The function divides n by 2 in each recursive call.
        - This continues until n == 1, so the number of calls is proportional to log₂(n).

        👉 Time Complexity = O(log n)


    🧠 Space Complexity: O(log n)

        - Each recursive call is added to the call stack.
        - Since there are log₂(n) calls in the worst case, the space usage on the stack is also log n.

        👉 Space Complexity = O(log n)

    Example:

        isPowerOfTwo(16) → 16 → 8 → 4 → 2 → 1 → ✅ 5 calls → log₂(16) = 4
        isPowerOfTwo(3) → immediate return after 1 call → constant time in this case.
*/