/*
    Climbing Stairs
    <------------->

    Given a staircase with n steps, the task is to print all possible ways to climb to the top of the staircase starting 
    from step 0. At each step, you can climb 1, 2, or 3 steps.
*/

const climbingStairs = (currPos, n, ans = "") => {
    /* Positive Base Case */
    if (currPos === n) {
        console.log(ans);
        return;
    }

    /* Negative Base Case */
    if (currPos > n) return;

    climbingStairs(currPos + 1, n, ans + "1");
    climbingStairs(currPos + 2, n, ans + "2");
    climbingStairs(currPos + 3, n, ans + "3");
};
climbingStairs(0, 5);

/*  
    Output -
    11111
    1112
    1121
    113
    1211
    122
    131
    2111
    212
    221
    23
    311
    32
*/

/*
    ⏱ Time Complexity: O(3ⁿ)

        - Each call makes 3 recursive calls: for steps of 1, 2, and 3.
        - This leads to a recursion tree with up to 3ⁿ nodes (since branching factor is 3 and height is up to n).

        👉 Time = O(3ⁿ)


    🧠 Space Complexity: O(n)

        - The maximum depth of the call stack is n (in the case of only +1 steps).
        - No memoization or extra storage is used apart from the call stack.

        👉 Space = O(n)


    📌 Example: climbingStairs(0, 5)

        Total sequences printed = number of distinct ways to reach 5 using steps of 1, 2, or 3.
        That equals: ways(5) = 13 total paths
*/




/*<------------------------------------------- Store Results in an Array ------------------------------------------->*/

const climbingStair = (currPos, n, ans = "", result = []) => {
    if (currPos === n) {
        result.push(ans);
        return;
    }

    if (currPos > n) return;

    climbingStair(currPos + 1, n, ans + "1", result);
    climbingStair(currPos + 2, n, ans + "2", result);
    climbingStair(currPos + 3, n, ans + "3", result);

    return result;
};
console.log(climbingStair(0, 5));
