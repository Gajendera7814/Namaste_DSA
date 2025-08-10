/*
    Guess Higher or Lower    Leetcode Problem - 374
    <------------------->    <-------------------->

    - We are playing the Guess Game. The game is as follows:

    - I pick a number from 1 to n. You have to guess which number I picked.

    - Every time you guess wrong, I will tell you whether the number I picked is higher or lower than your guess.

    - You call a pre-defined API int guess(int num), which returns three possible results:

        -1: Your guess is higher than the number I picked (i.e. num > pick).
        1: Your guess is lower than the number I picked (i.e. num < pick).
        0: your guess is equal to the number I picked (i.e. num == pick).

    - Return the number that I picked.

    Example 1:

        Input: n = 10, pick = 6
        Output: 6

    Example 2:

        Input: n = 1, pick = 1
        Output: 1

    Example 3:

        Input: n = 2, pick = 1
        Output: 1
*/

/*
    Steps Follow -

    - Initialize two pointers: l = 1 and r = n.
    - Use binary search to guess the middle number m.
    - If guess(m) returns:
        0 → m is the correct number
        -1 → the picked number is smaller → move left
        1 → the picked number is larger → move right
    - Repeat until the number is found.
*/

/*
    🔁 Initial values:

        picked = 6
        start = 1
        end = 10

    🔁 Iteration 1:

        🔸 mid = 1 + Math.floor((10 - 1) / 2)
            = 1 + Math.floor(9 / 2)
            = 1 + 4
            = 5

        🔸 Call guess(5): 5 < picked(6) → return 1 (meaning "too low").

        🔸 Since res = 1 → start = mid + 1 = 6.

        Now: start = 6, end = 10.

    
    🔁 Iteration 2:

        🔸 mid = 6 + Math.floor((10 - 6) / 2)
            = 6 + Math.floor(4 / 2)
            = 6 + 2
            = 8

        🔸 Call guess(8): 8 > picked(6) → return -1 (meaning "too high").

        🔸 Since res < 0 → end = mid - 1 = 7.

        Now: start = 6, end = 7.

    
    🔁 Iteration 3:

        🔸 mid = 6 + Math.floor((7 - 6) / 2)
            = 6 + Math.floor(1 / 2)
            = 6 + 0
            = 6

        🔸 Call guess(6): 6 === picked(6) → return 0.

        🔸 res === 0 → return mid → 6.

    Output: 6
*/

let picked = 6;

const guess = (num) => {
    if (num === picked) return 0;
    return num > picked ? -1 : 1;
};

const guessNumber = (n) => {
    let start = 1;
    let end = n;

    while (start <= end) {
        let mid = start + Math.floor((end - start) / 2);
        let res = guess(mid);

        if (res === 0) {
            return mid;
        } else if (res < 0) {
            end = mid - 1;
        } else {
            start = mid + 1;
        }
    }
};
console.log(guessNumber(10)); // Output: 6

/*
    ⏱️ Time Complexity: O(log n)

        - It uses binary search between 1 and n.
        - Each loop iteration halves the search space.
        - Number of iterations: O(log₂ n)
        - Each guess() call is O(1).

    🧠 Space Complexity: O(1)

        - Uses only fixed variables: start, end, mid, res.
        - No extra data structures dependent on input size.
*/