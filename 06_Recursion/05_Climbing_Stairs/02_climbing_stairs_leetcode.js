/*
    Climbing Stairs    Leetcode Problem - 70
    <------------->    <------------------->

    You are climbing a staircase. It takes n steps to reach the top.

    Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?

    Example 1:

        Input: n = 2,  Output: 2
        
        Explanation: There are two ways to climb to the top.
        1. 1 step + 1 step
        2. 2 steps

    Example 2:

        Input: n = 3,  Output: 3

        Explanation: There are three ways to climb to the top.
        1. 1 step + 1 step + 1 step
        2. 1 step + 2 steps
        3. 2 steps + 1 step
*/

/*
    Recursive Tree -

    climbStairs(2)
    ├── climbStairs(1)
    │   ├── climbStairs(0) → 1
    │   └── climbStairs(-1) → 0
    └── climbStairs(0) → 1

    Total = 1 + 0 + 1 = 2
*/

/*
    climbStairs(3)
    ├── climbStairs(2) → 2
    └── climbStairs(1) → 1

    Total = 2 + 1 = 3
*/

const climbStairs = (n) => {
    /* Base cases */
    if (n === 0) return 1; /* One way to stay at the ground (do nothing) */
    if (n < 0) return 0;   /* No way to climb if negative steps */

    return climbStairs(n - 1) + climbStairs(n - 2);
};
console.log(climbStairs(2)); // Output: 2
console.log(climbStairs(3)); // Output: 3

/*
    ⏱ Time Complexity: O(2ⁿ)

        - Each call makes two recursive calls (n - 1 and n - 2), forming a binary recursion tree.
        - The total number of nodes (calls) in this tree is exponential in n.

        👉 Time = O(2ⁿ)


    🧠 Space Complexity: O(n)

        - The maximum recursion depth (call stack height) is n — this happens in the worst case when the function keeps 
          calling climbStairs(n - 1).

        👉 Space = O(n)
*/
