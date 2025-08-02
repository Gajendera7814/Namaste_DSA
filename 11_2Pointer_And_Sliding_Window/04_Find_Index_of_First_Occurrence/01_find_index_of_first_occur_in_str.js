/*
    Find the Index of the First Occurrence in a String     Leetcode Problem - 28
    <------------------------------------------------>     <-------------------->
    
    Given two strings needle and haystack, return the index of the first occurrence of needle in haystack, or -1 
    if needle is not part of haystack.

 
    Example 1:

        Input: haystack = "sadbutsad",  needle = "sad",  Output: 0

        Explanation: "sad" occurs at index 0 and 6. The first occurrence is at index 0, so we return 0.

    Example 2:

        Input: haystack = "leetcode",  needle = "leeto",  Output: -1

        Explanation: "leeto" did not occur in "leetcode", so we return -1.
*/

/*
    Approach :-

    - Loop through each index i in haystack where needle could start (0 to n - m).
    - For each i, compare needle with the substring starting at i.
    - If all characters match, return i.
    - If no match is found, return -1.
*/

/*
    📌 Input:

        haystack = "saturdaysad" (length n = 11)
        needle = "sad" (length m = 3)

        Loop runs from i = 0 to n - m = 8.

        🧮 Dry Run Table:

        | i | haystack[i ... i+2] | Compare with "sad" | Characters Compared              | Match? | Action           |
        |---|---------------------|--------------------|----------------------------------|--------|----------------- |
        | 0 |  "sat"              | "sad"              | 's'=='s', 'a'=='a', 't'!='d'     | ❌     | break inner loop |
        | 1 |  "atu"              | "sad"              | 'a'!='s'                         | ❌     | break inner loop |
        | 2 |  "tur"              | "sad"              | 't'!='s'                         | ❌     | break inner loop |
        | 3 |  "urd"              | "sad"              | 'u'!='s'                         | ❌     | break inner loop |
        | 4 |  "rda"              | "sad"              | 'r'!='s'                         | ❌     | break inner loop |
        | 5 |  "day"              | "sad"              | 'd'!='s'                         | ❌     | break inner loop |
        | 6 |  "ays"              | "sad"              | 'a'!='s'                         | ❌     | break inner loop |
        | 7 |  "ysa"              | "sad"              | 'y'!='s'                         | ❌     | break inner loop |
        | 8 |  "sad"              | "sad"              | 's'=='s', 'a'=='a', 'd'=='d'     | ✅     | return 8         |


        ✅ Output: 8


    The first occurrence of "sad" starts at index 8 in "saturdaysad".
*/

const strStr = (haystack, needle) => {
    let n = haystack.length;
    let m = needle.length;

    for (let i = 0; i <= n - m; i++) {
        let j = 0;

        for (j = 0; j < m; j++) {
            if (haystack[i + j] !== needle[j]) {
                break;
            }
        }

        if (j === m) {
            return i;
        }
    }
    return -1;
};
console.log(strStr("leetcode", "leeto"));   // Output: -1
console.log(strStr("saturdaysad", "sad"));  // Output: 8

/*
    ⏱️ Time Complexity:

        Outer loop runs from i = 0 to n - m, i.e., O(n - m + 1).
        Inner loop runs up to m times in the worst case (when substrings partially match).

        Worst Case:

            - Each character in haystack could potentially start a match attempt that goes up to m characters.
            
            So total comparisons: (n - m + 1) × m → Time Complexity = O(n × m) in the worst case.


        Best Case:

            When the match is found on the first attempt → Time = O(m)


    💾 Space Complexity:

        - No extra data structures used, just integers and indices.
        - No recursive stack or additional memory usage.

    👉 Space Complexity = O(1)
*/