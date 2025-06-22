/*
    Fibonacci Number     Leetcode Problem - 509
    <-------------->     <--------------------->

    The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number 
    is the sum of the two preceding ones, starting from 0 and 1. That is,

        F(0) = 0, F(1) = 1
        F(n) = F(n - 1) + F(n - 2), for n > 1.
    
    Given n, calculate F(n).

    Example 1:

        Input: n = 2, Output: 1
        Explanation: F(2) = F(1) + F(0) = 1 + 0 = 1.

    Example 2:

        Input: n = 3, Output: 2
        Explanation: F(3) = F(2) + F(1) = 1 + 1 = 2.

    Example 3:

        Input: n = 4, Output: 3
        Explanation: F(4) = F(3) + F(2) = 2 + 1 = 3.
*/

/*
    Recursive Diagram -

    fib(5)
    ├── fib(4)
    │   ├── fib(3)
    │   │   ├── fib(2)
    │   │   │   ├── fib(1) → 1
    │   │   │   └── fib(0) → 0
    │   │   └── fib(1) → 1
    │   └── fib(2)
    │       ├── fib(1) → 1
    │       └── fib(0) → 0
    └── fib(3)
        ├── fib(2)
        │   ├── fib(1) → 1
        │   └── fib(0) → 0
        └── fib(1) → 1
*/

const fib = (n) => {
    if (n <= 1) return n;

    return fib(n - 1) + fib(n - 2);
};
console.log(fib(2)); // Output: 1
console.log(fib(3)); // Output: 2
console.log(fib(4)); // Output: 3
console.log(fib(5)); // Output: 5

/*
    ⏱ Time Complexity: O(2ⁿ)

        - The function makes two recursive calls at each step (for n - 1 and n - 2).
        - This creates a binary recursion tree of height n.
        - The total number of nodes (calls) in the recursion tree grows exponentially, approximately like 2ⁿ.

        👉 Time Complexity = O(2ⁿ)

    🧠 Space Complexity: O(n)

        - The maximum depth of the call stack is n (in the worst case), as the leftmost branch goes down to fib(0).
        - There’s no extra memory used apart from the recursive stack frames.

        👉 Space Complexity = O(n)

   Example : fib(5)

        Calls made: 15 total (due to overlapping subproblems)
        Maximum stack depth: 5
*/