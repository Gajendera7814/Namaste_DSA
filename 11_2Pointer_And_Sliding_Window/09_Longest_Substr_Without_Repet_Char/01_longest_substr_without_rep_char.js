/*
    Longest Substring Without Repeating Characters     Leetcode Problem - 3
    <--------------------------------------------->    <------------------>

    Given a string s, find the length of the longest substring without duplicate characters.

    Example 1:

        Input: s = "abcabcbb",  Output: 3
        Explanation: The answer is "abc", with the length of 3.

    Example 2:

        Input: s = "bbbbb",  Output: 1
        Explanation: The answer is "b", with the length of 1.

    Example 3:

        Input: s = "pwwkew",  Output: 3
        Explanation: The answer is "wke", with the length of 3.
        Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
*/

/* 👉 maximumWS ➤ maximum window size */

/*
    Approach
    
    - Using two pointers i and j to form a sliding window that keeps track of the current substring without 
      repeating characters.

    - A hash map map stores the most recent index of each character.
    
    - If we encounter a repeating character that’s within the current window, we move the start pointer i 
      just after its last occurrence.

    - At each step, we calculate the window size and update the maximum length maxWS
*/


/*
    📌 Initial values:

        i = 0
        maximumWS = 0
        map = {}


    🔁 Loop through each character (j from 0 to 12)
    
        🔹 Step 1: j = 0, char = 'a'

            'a' not in map, no duplicate → proceed
            Update map: { a: 0 }
            currentWS = j - i + 1 = 0 - 0 + 1 = 1
            maximumWS = max(0, 1) = 1

        🔹 Step 2: j = 1, char = 'b'

            'b' not in map → OK
            Update map: { a: 0, b: 1 }
            currentWS = 1 - 0 + 1 = 2
            maximumWS = 2

        🔹 Step 3: j = 2, char = 'c'

            'c' not in map → OK
            Update map: { a: 0, b: 1, c: 2 }
            currentWS = 2 - 0 + 1 = 3
            maximumWS = 3

        🔹 Step 4: j = 3, char = 'd'

            'd' not in map → OK
            Update map: { a: 0, b: 1, c: 2, d: 3 }
            currentWS = 3 - 0 + 1 = 4
            maximumWS = 4

        🔹 Step 5: j = 4, char = 'e'

            'e' not in map → OK
            Update map: { a: 0, b: 1, c: 2, d: 3, e: 4 }
            currentWS = 4 - 0 + 1 = 5
            maximumWS = 5

        🔹 Step 6: j = 5, char = 'a'

            'a' was last seen at index 0, and 0 >= i (0) → Duplicate!
            Move i = map['a'] + 1 = 1

            Update map: { a: 5, b: 1, c: 2, d: 3, e: 4 }
            currentWS = j - i + 1 = 5 - 1 + 1 = 5  (from i = 1 to j = 5)
            maximumWS = 5

        🔹 Step 7: j = 6, char = 'f'

            'f' not in map → OK
            Update map: { a: 5, b: 1, c: 2, d: 3, e: 4, f: 6 }
            currentWS = 6 (from i = 1 to j = 6)
            maximumWS = 6

        🔹 Step 8: j = 7, char = 'b'

            'b' was last seen at index 1, and 1 >= i (1) → Duplicate!
            Move i = map['b'] + 1 = 2
            Update map: { a: 5, b: 7, c: 2, d: 3, e: 4, f: 6 }
            currentWS = 6
            maximumWS remains 6

        🔹 Step 9: j = 8, char = 'd'

            'd' was last seen at 3, and 3 >= i (2) → Duplicate!
            Move i = map['d'] + 1 = 4
            Update map: { a: 5, b: 7, c: 2, d: 8, e: 4, f: 6 }
            currentWS = 5 (j = 8, i = 4)
            maximumWS = 6

        🔹 Step 10: j = 9, char = 'g'

            'g' not in map → OK
            Update map: { a: 5, b: 7, c: 2, d: 8, e: 4, f: 6, g: 9 }
            currentWS = 6 (from i = 4 to j = 9)
            maximumWS = 6

        🔹 Step 11: j = 10, char = 'c'

            'c' was last seen at 2, and 2 < i (4) → not in current window → OK
            Update map: { a: 5, b: 7, c: 10, d: 8, e: 4, f: 6, g: 9 }
            currentWS = j - i + 1 = 7
            maximumWS = 7

        🔹 Step 12: j = 11, char = 'b'

            'b' was last seen at 7, and 7 >= i (4) → Duplicate!
            Move i = map['b'] + 1 = 8
            Update map: { a: 5, b: 11, c: 10, d: 8, e: 4, f: 6, g: 9 }
            currentWS = j - i + 1 = 4
            maximumWS = 7

        🔹 Step 13: j = 12, char = 'b'

            'b' last seen at 11, and 11 >= i (8) → Duplicate!
            Move i = map['b'] + 1 = 12
            Update map: { a: 5, b: 12, c: 10, d: 8, e: 4, f: 6, g: 9 }
            currentWS = 1
            maximumWS = 7

    ✅ Final Result: 7
*/


const lengthOfLongestSubstring = (str) => {
    let i = 0; /* Start index of the current window (left pointer) */
    let j = 0; /* End index of the current window (right pointer) */
    let map = {}; /* Stores the last seen index of each character */
    let maximumWS = 0; /* Stores the maximum window size (longest substring) */

    for (let j = 0; j < str.length; j++) {
        let char = str[j]; // Current character

        /* If the character is already in the map and its index is within the current window */
        if (map[char] !== undefined && map[char] >= i) {
            /* Move the start of the window to one position after the last occurrence of the current character */
            i = map[char] + 1;
        }

        /* Update the latest index of the current character */
        map[char] = j;

        /* Calculate the current window size (substring length) */
        let currentWS = j - i + 1;

        /* Update the maximum window size if the current one is longer */
        maximumWS = Math.max(maximumWS, currentWS);
    }

    /* Return the length of the longest substring without repeating characters */
    return maximumWS;
};
console.log(lengthOfLongestSubstring("bbbbb"));         // Output: 1
console.log(lengthOfLongestSubstring("abcabcbb"));      // Output: 3
console.log(lengthOfLongestSubstring("abcdeafbdgcbb")); // Output: 7


/*
    ⏱️ Time Complexity: O(n)

        - Let n be the length of the input string str.
        - The main loop (for (let j = 0; j < str.length; j++)) runs once for each character, so that's O(n).
        - The inner if condition and map operations (map[char], map[char] = j) all take O(1) time (hash map lookups).
        - The left pointer i only moves forward, never backward.

            - So each character is processed at most twice (once by j, and potentially once when i moves) → still linear.

    🧠 Space Complexity: O(k)

        - map stores the last seen index of each character.
        - In the worst case (all characters are unique), map will store k entries, where k is the size of the character set.
        - For ASCII input: k = 128 → O(1) constant space
        - For Unicode or arbitrary input, space = O(min(n, k)), where:

            n = string length
            k = total number of unique characters

        - So space complexity is O(k), where k is the number of unique characters in the string.
*/