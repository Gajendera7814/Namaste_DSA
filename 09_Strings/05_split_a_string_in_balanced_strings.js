/*
    Split a String in Balanced Strings    Leetcode Problem - 1221
    <-------------------------------->    <--------------------->

    Balanced strings are those that have an equal quantity of 'L' and 'R' characters.

    Given a balanced string s, split it into some number of substrings such that:

        - Each substring is balanced.
    
    Return the maximum number of balanced strings you can obtain.
 

    Example 1:

        Input: s = "RLRRLLRLRL",  Output: 4
        Explanation: s can be split into "RL", "RRLL", "RL", "RL", each substring contains same number of 'L' and 'R'.

    Example 2:

        Input: s = "RLRRRLLRLL",  Output: 2
        
        Explanation: s can be split into "RL", "RRRLLRLL", each substring contains same number of 'L' and 'R'.

        Note that s cannot be split into "RL", "RR", "RL", "LR", "LL", because the 2nd and 5th substrings are not balanced.

    Example 3:

        Input: s = "LLLLRRRR",  Output: 1
        Explanation: s can be split into "LLLLRRRR".
*/

/*
    Input string: "RLRRLLRLRL"


    ✅ Goal: Split the string into the maximum number of balanced substrings (equal number of R and L in each substring).


    🔄 Step-by-step Execution

    🔸 Initialization: R = 0, L = 0, count = 0

    🔹 Loop Iteration:

        |  i  | str[i] | R | L |  R === L? | count | Comment                    |
        |-----|--------|---|---|-----------|-------|----------------------------|
        | 0   | 'R'    | 1 | 0 | ❌       | 0     | Unbalanced                 |
        | 1   | 'L'    | 1 | 1 | ✅       | 1     | 1st balanced → reset R & L |
        |     |        | 0 | 0 |           |       |                            |
        | 2   | 'R'    | 1 | 0 | ❌        | 1     |                            |
        | 3   | 'R'    | 2 | 0 | ❌        | 1     |                            |
        | 4   | 'L'    | 2 | 1 | ❌        | 1     |                            |
        | 5   | 'L'    | 2 | 2 | ✅        | 2     | 2nd balanced → reset R & L |
        |     |        | 0 | 0 |            |       |                            |
        | 6   | 'R'    | 1 | 0 | ❌        | 2     |                            |
        | 7   | 'L'    | 1 | 1 | ✅        | 3     | 3rd balanced → reset R & L |
        |     |        | 0 | 0 |            |       |                            |
        | 8   | 'R'    | 1 | 0 | ❌        | 3     |                            |
        | 9   | 'L'    | 1 | 1 | ✅        | 4     | 4th balanced → reset R & L |


    🔚 Final Values: R = 0, L = 0, count = 4


    📌 Balanced Substrings

    1. "RL"
    2. "RRLL"
    3. "RL"
    4. "RL"
*/

const balancedStringSplit = (str) => {
    let R = 0;
    let L = 0;
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === "R") {
            R++;
        } else {
            L++;
        }

        if (L === R) {
            count++;
            R = 0;
            L = 0;
        }
    }

    return count;
};
console.log(balancedStringSplit("RLRRLLRLRL"));

/*
    ⏱️ Time Complexity: O(n),  Where n is the length of the input string str.

        - The function loops through each character in the input string exactly once.
        - Inside the loop, only simple operations are performed: comparisons, increments, and assignments — all in constant time.


    🧠 Space Complexity: O(1)

        - Variables R, L, and count are simple integers → O(1) space.
        - No additional data structures (arrays, sets, maps, etc.) are used.
*/






/*<--------------------------------------- Another Ways (In Optimized Ways) --------------------------------------->*/


/*
    🔢 Input: str = "RLRRRLLRLL"

    🔄 Step-by-Step Dry Run

        |  i  | str[i] |  temp  |  count  | Explanation                  |
        |-----|--------|--------|---------|------------------------------|
        | 0   | 'R'    | 1      | 0       | temp++                       |
        | 1   | 'L'    | 0      | 1       | temp--; balanced → count++   |
        | 2   | 'R'    | 1      | 1       | temp++                       |
        | 3   | 'R'    | 2      | 1       | temp++                       |
        | 4   | 'R'    | 3      | 1       | temp++                       |
        | 5   | 'L'    | 2      | 1       | temp--                       |
        | 6   | 'L'    | 1      | 1       | temp--                       |
        | 7   | 'R'    | 2      | 1       | temp++                       |
        | 8   | 'L'    | 1      | 1       | temp--                       |
        | 9   | 'L'    | 0      | 2       | temp--; balanced → count++   |


    🔚 Final Result: count = 2


    ✅ Balanced substrings are:

        1. "RL"
        2. "RRRLLRLL" (this whole segment is one big balanced part)


    ✅ Output: ➝ 2
*/

const balancedStringSplitOptimize = (str) => {
    let temp = 0
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === "R") {
            temp++;
        } else {
            temp--;
        }

        if (temp === 0) {
            count++;
        }
    }

    return count;
};
console.log(balancedStringSplitOptimize("LLLLRRRR"));
console.log(balancedStringSplitOptimize("RLRRRLLRLL"));