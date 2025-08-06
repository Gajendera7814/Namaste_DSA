/*
    Longest Repeating Character Replacement     Leetcode Problem - 424
    <-------------------------------------->    <--------------------->

    You are given a string s and an integer k. You can choose any character of the string and change it to any other 
    uppercase English character. You can perform this operation at most k times.

    Return the length of the longest substring containing the same letter you can get after performing the above operations.


    Example 1:

        Input: s = "ABAB", k = 2, Output: 4
        Explanation: Replace the two 'A's with two 'B's or vice versa.

    Example 2:

        Input: s = "AABABBA", k = 1, Output: 4
        Explanation: Replace the one 'A' in the middle with 'B' and form "AABBBBA".
        The substring "BBBB" has the longest repeating letters, which is 4.

    There may exists other ways to achieve this answer too.
*/


/* 📌 Note - The Sliding Window technique is commonly used when solving problems involving "substrings". */


/*
    Approach -

    - Use a sliding window with two pointers i and j to represent the current window.
    
    - Maintain a frequency array map of size 26 for uppercase letters.
    
    - At each step, check if the window is valid:
        
        👉 A window is valid if total letters - max frequent letter ≤ k (i.e., we can change ≤ k chars to make all same).
    
    - If valid, expand the window (j++), else shrink from left (i++).
    
    - Track the maximum valid window size throughout.
*/


/*
    ✅ Initial Setup:

        str = "AABABBA"
        k = 1
        i = 0, j = 0
        map = Array(26).fill(0) → all 0s
        map['A'] = 1 → map[0] = 1 (A = charCode 65 → index 0)
        maxWindow = 0


    🔁 Loop Begins — while (j < str.length)

        🔹 Step 1: i = 0, j = 0, window = "A"

            map = [1, 0, 0, ..., 0]
            isWindowValid(map, k): totalCount = 1, maxCount = 1 → valid since (1 - 1) ≤ 1

            maxWindow = max(0, 1) = 1
            j++ → j = 1
            str[1] = 'A' → map[0] += 1 → map = [2, 0, ..., 0]


        🔹 Step 2: i = 0, j = 1, window = "AA"

            map = [2, 0, ..., 0]
            isWindowValid → total = 2, max = 2 → (2 - 2) = 0 ≤ k → ✅ valid
            maxWindow = max(1, 2) = 2
            j++ → j = 2
            str[2] = 'B' → map[1] += 1 → map = [2, 1, ..., 0]


        🔹 Step 3: i = 0, j = 2, window = "AAB"

            map = [2, 1]
            isWindowValid → total = 3, max = 2 → (3 - 2) = 1 ≤ k → ✅ valid
            maxWindow = max(2, 3) = 3
            j++ → j = 3
            str[3] = 'A' → map[0] += 1 → map = [3, 1]


        🔹 Step 4: i = 0, j = 3, window = "AABA"

            map = [3, 1]
            isWindowValid → total = 4, max = 3 → (4 - 3) = 1 ≤ k → ✅ valid
            maxWindow = max(3, 4) = 4
            j++ → j = 4
            str[4] = 'B' → map[1] += 1 → map = [3, 2]


        🔹 Step 5: i = 0, j = 4, window = "AABAB"

            map = [3, 2]
            isWindowValid → total = 5, max = 3 → (5 - 3) = 2 > k → ❌ not valid
            shrink window: map['A']-- → map = [2, 2]
            i++ → i = 1


        🔹 Step 6: i = 1, j = 4, window = "ABAB"

            map = [2, 2]
            isWindowValid → total = 4, max = 2 → (4 - 2) = 2 > k → ❌
            shrink window: map['A']-- → map = [1, 2]
            i++ → i = 2


        🔹 Step 7: i = 2, j = 4, window = "BAB"

            map = [1, 2]
            isWindowValid → total = 3, max = 2 → (3 - 2) = 1 ≤ k → ✅ valid
            maxWindow = max(4, 3) = 4
            j++ → j = 5
            str[5] = 'B' → map[1] += 1 → map = [1, 3]


        🔹 Step 8: i = 2, j = 5, window = "BABB"

            map = [1, 3]
            isWindowValid → total = 4, max = 3 → (4 - 3) = 1 ≤ k → ✅ valid
            maxWindow = max(4, 4) = 4
            j++ → j = 6
            str[6] = 'A' → map[0] += 1 → map = [2, 3]


        🔹 Step 9: i = 2, j = 6, window = "BABBA"

            map = [2, 3]
            isWindowValid → total = 5, max = 3 → (5 - 3) = 2 > k → ❌
            shrink window: map['B']-- → map = [2, 2]
            i++ → i = 3


        🔹 Step 10: i = 3, j = 6, window = "ABBA"

            map = [2, 2]
            isWindowValid → total = 4, max = 2 → (4 - 2) = 2 > k → ❌
            shrink window: map['A']-- → map = [1, 2]
            i++ → i = 4


        🔹 Step 11: i = 4, j = 6, window = "BBA"

            map = [1, 2]
            isWindowValid → total = 3, max = 2 → (3 - 2) = 1 ≤ k → ✅ valid
            maxWindow = max(4, 3) = 4
            j++ → j = 7 (loop ends)

        ✅ Final Output: return maxWindow = 4

    🔚 Final Answer: 4
*/


/*
    Function to find the length of the longest substring where we can replace at most 'k' characters to make 
    all characters in the substring the same
*/
const characterReplacement = (str, k) => {
    let i = 0, j = 0;
    let map = Array(26).fill(0); /* Stores frequency of each uppercase letter (A-Z) */
    
    /* Initialize the first character's frequency */
    map[str.charCodeAt(0) - 65] = 1;
    
    let maxWindow = 0; /* Store the length of the maximum valid window found */

    /* Start sliding window */
    while (j < str.length) {
        /* Check if the current window is valid: A window is valid if total characters to change (total - most frequent char) <= k */
        if (isWindowValid(map, k)) {
            /* Update max window size if this window is valid */
            maxWindow = Math.max(maxWindow, j - i + 1);

            j++; /* Expand window from the right */
            
            /* Only update frequency if we haven’t crossed the string boundary */
            if (j < str.length) {
                map[str.charCodeAt(j) - 65]++;
            }
        } else {
            /* If not valid, shrink the window from the left */
            map[str.charCodeAt(i) - 65]--;
            i++;
        }
    }

    return maxWindow;
};

/* Helper function to check if current window is valid */
const isWindowValid = (map, k) => {
    let totalCount = 0; /* Total characters in current window */
    let maxCount = 0;   /* Frequency of the most common character in the window */

    /* Calculate total characters and most frequent character count */
    for (let i = 0; i < 26; i++) {
        totalCount += map[i];
        maxCount = Math.max(maxCount, map[i]);
    }

    /* If we can replace the remaining characters (total - maxCount) with at most 'k' changes, it's valid */
    return (totalCount - maxCount <= k);
};
console.log(characterReplacement("AABABBA", 1)); // Output: 4
console.log(characterReplacement("AABEAFAABEAFA", 2)); // Output: 5


/*
    ⏱️ Time Complexity: O(26 * n) = O(n)

        Let n = str.length

        Breakdown:

        - The main loop (while (j < str.length)) runs up to n times — j moves forward once per iteration.
        - Inside each loop, we call isWindowValid(map, k), which iterates over the 26 letters → constant time O(26).
        - So, total time: O(n * 26) → O(n)


    🧠 Space Complexity: O(1)

        - We use a fixed-size array of 26 integers (map) to store character frequencies.
        - No additional space depends on n or the input size.
*/