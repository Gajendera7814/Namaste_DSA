/*
    Permutation in String      Leetcode Problem - 567
    <-------------------->     <--------------------->

    Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.

    In other words, return true if one of s1's permutations is the substring of s2.


    Example 1:

        Input: s1 = "ab",  s2 = "eidbaooo",  Output: true
        Explanation: s2 contains one permutation of s1 ("ba").

    Example 2:

        Input: s1 = "ab", s2 = "eidboaoo"
        Output: false
*/

/*
    Approach :-

    - Use two frequency arrays hashString and hashWindow of size 26 to count character occurrences (assuming lowercase English letters).
    
    - Fill both arrays with frequencies from s1 and the first window of s2 of length equal to s1.
    
    - Slide the window across s2 one character at a time:
    
        - At each step, compare the two frequency arrays using isHashSame().

    - If they match, it means a permutation of s1 is present in s2, so return true.

        Otherwise, update the window by removing the leftmost character and adding the next character.

    - If no match is found till the end, return false.
*/


const checkInclusion = (s1, s2) => {
    /* If s1 is longer than s2, s1 can't be a permutation of any substring of s2 */
    if (s1.length > s2.length) return false;

    /* Create frequency arrays for s1 and the initial window of s2 */
    let hashString = Array(26).fill(0); /* To store frequency of characters in s1 */
    let hashWindow = Array(26).fill(0); /* To store frequency of characters in current window of s2 */
    let windowLength = s1.length;

    /* Initialize both frequency arrays with the first 'windowLength' characters */
    for (let i = 0; i < windowLength; i++) {
        hashString[s1.charCodeAt(i) - 97]++;     /* Count char frequency in s1 */
        hashWindow[s2.charCodeAt(i) - 97]++;     /* Count char frequency in initial s2 window */
    }

    let i = 0;
    let j = windowLength - 1;

    /* Sliding window starts here */
    while (j < s2.length) {
        /* If both hash arrays are same, a permutation exists */
        if (isHashSame(hashString, hashWindow)) {
            return true;
        }

        /* Slide the window by removing the leftmost character */
        hashWindow[s2.charCodeAt(i) - 97]--;
        i++;
        j++;

        /* Add the new character entering the window */
        if (j < s2.length) {
            hashWindow[s2.charCodeAt(j) - 97]++;
        }
    }

    return false;
};

/* Compare two frequency arrays */
const isHashSame = (hashString, hashWindow) => {
    for (let i = 0; i < 26; i++) {
        if (hashString[i] !== hashWindow[i]) {
            return false;
        }
    }
    return true;
};
console.log(checkInclusion("ab", "eidboaoo"));    // Output: false
console.log(checkInclusion("gef", "abcdefghij")); // Output: true


/*
    ⏱️ Time Complexity: O(N)

        Breakdown:

        1. Initialization of arrays (size 26): Array(26).fill(0) → O(26) = O(1)

        2. First for loop to populate frequency arrays: Loop runs s1.length times → O(M), where M = s1.length

        3. Sliding window while loop:
            
            - Runs s2.length - s1.length + 1 times → ≈ O(N - M + 1), where N = s2.length
            
            - Inside the loop:

                isHashSame is called each time → O(26) = O(1)
                Increment/decrement operations → O(1)

        📌 So total = O((N - M + 1) * 26) ≈ O(N)

    
    🧠 Space Complexity: O(1)

        1. Two fixed-size arrays of length 26:

            👉 hashString and hashWindow → O(26 + 26) = O(1)

        2. No additional space used proportional to input size.
*/