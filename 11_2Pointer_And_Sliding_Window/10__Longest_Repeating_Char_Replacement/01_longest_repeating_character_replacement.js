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
