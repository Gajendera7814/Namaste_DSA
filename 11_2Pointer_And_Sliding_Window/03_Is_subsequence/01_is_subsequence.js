/*
    Is subsequence     Leetcode Problem - 392
    <------------->    <--------------------->

    Given two strings s and t, return true if s is a subsequence of t, or false otherwise.

    A subsequence of a string is a new string that is formed from the original string by deleting some (can be none) of the 
    characters without disturbing the relative positions of the remaining characters. 
    (i.e., "ace" is a subsequence of "abcde" while "aec" is not).

    Example 1:

        Input: s = "abc", t = "ahbgdc"
        Output: true

    Example 2:

        Input: s = "axc", t = "ahbgdc"
        Output: false
*/

/*
    Approach:

    - Use two pointers i (for string s) and j (for string t).
    
    - Traverse through t using j.
    
    - If characters match (s[i] === t[j]), move i to the next character.
        
        - Always move j
    
    - If i reaches the end of s, it means all characters of s are found in t in order.
    
    - Return true if i === s.length, else false.
*/

/*
    📌 Input: s = "abc", t = "ahbgdc" 

    Note: This is a two-pointer approach checking if string s is a subsequence of t.
    
    🔄 Step 1: Initialize
        → i = 0, j = 0
        → s[i] = 'a', t[j] = 'a' → match → increment i → i = 1
        → increment j → j = 1

    🔄 Step 2:
        → s[i] = 'b', t[j] = 'h' → no match
        → increment j → j = 2

    🔄 Step 3:
        → s[i] = 'b', t[j] = 'b' → match → increment i → i = 2
        → increment j → j = 3

    🔄 Step 4:
        → s[i] = 'c', t[j] = 'g' → no match
        → increment j → j = 4

    🔄 Step 5:
        → s[i] = 'c', t[j] = 'd' → no match
        → increment j → j = 5

    🔄 Step 6:
        → s[i] = 'c', t[j] = 'c' → match → increment i → i = 3
        → increment j → j = 6 (loop ends, as j == t.length)

    ✅ Final Output: true

    📌 Final State: All characters of s were found in t in order. Hence, s is a subsequence of t.
*/

const isSubsequence = (s, t) => {
    let i = 0;
    let j = 0;

    while (j < t.length) {
        if (s[i] === t[j]) {
            i++;
        } 
        j++;
    }
    return i === s.length;
};
console.log(isSubsequence("abc", "ahbgdc"));

/*
    ⏱️ Time Complexity: O(n)
    🧠 Space Complexity: O(1)
*/

