/*
    Longest Common Prefix     Leetcode Problem - 14
    <-------------------->    <------------------->

    Write a function to find the longest common prefix string amongst an array of strings.

    If there is no common prefix, return an empty string "".

 
    Example 1:

        Input: strs = ["flower", "flow", "flight"],  Output: "fl"

    Example 2:

        Input: strs = ["dog", "racecar", "car"],  Output: ""
        Explanation: There is no common prefix among the input strings.
*/

/*<---------------------------------------- Approach Name: Vertical Scanning ---------------------------------------->*/

/*
    🧠 Vertical Scanning Approach — How It Works

    💡 Idea:

        - Vertical scanning means we compare characters vertically—i.e., at the same index—in all strings.

        You take the first string as the "base" and compare each character column-wise with the corresponding character 
        in all other strings.

    📊 Input: ["flow", "flower", "flight"]

        First word: "flow"
        Goal: Check each character of "flow" and see if same character is present in same position in all other words.

    🔁 Outer loop starts (goes character by character of "flow")


    ▶️ Step 1: i = 0

        char = strs[0][0] = 'f'

        Compare with:

            "flower"[0] = 'f' ✅
            "flight"[0] = 'f' ✅

        ✅ All match → continue to next character.


    ▶️ Step 2: i = 1

        char = 'l'
        
        Compare with:

            "flower"[1] = 'l' ✅
            "flight"[1] = 'l' ✅

        ✅ All match → continue to next character.


    ▶️ Step 3: i = 2

        char = 'o'

        Compare with:

            "flower"[2] = 'o' ✅
            "flight"[2] = 'i' ❌ (mismatch!)

        ❌ Characters don’t match → We stop here.


    return strs[0].slice(0, 2);  --->  from index 0 to 2 => "fl"

    ✅ Final Output: "fl"


    | i | char |  "flower"[i] |  "flight"[i] | Match? |
    |---|------|--------------|--------------|--------|
    | 0 | 'f'  | 'f'          | 'f'          | ✅     |
    | 1 | 'l'  | 'l'          | 'l'          | ✅     |
    | 2 | 'o'  | 'o'          | 'i'          | ❌     |

    - At index 2, "flow"[2] = 'o' and "flight"[2] = 'i' → mismatch
    So the common prefix is from index 0 to 2 → "fl"
*/


/*
    🔁 Steps:

    1. Start looping through each character in the first string.

    2. For each character (at index i):

        Check if all other strings:

            - Have a character at index i
            - That character matches strs[0][i]
    
    3. If a mismatch is found, return the prefix up to that index.

    4. If no mismatch, return the entire first string.
*/

const longestCommonPrefix = (strs) => {
    if (!strs.length) return "";

    for (let i = 0; i < strs[0].length; i++) {
        let char = strs[0][i];

        for (let j = 1; j < strs.length; j++) {
            if (i >= strs[j].length || strs[j][i] !== char) {
                return strs[0].slice(0, i);
            }
        }
    }

    return strs[0]; /* all characters matched */
};
console.log(longestCommonPrefix(["flow", "flower", "flight"]));


/*
    🧠 Let’s Define:

        n = number of strings
        m = length of the shortest string


    ⏰ Time Complexity: O(n × m)

        Explanation:

        - In the worst case, all characters match across all strings.
        - For each character index i (up to m), you:

            - Compare that character in all n strings.

        - So:
            → m character positions × n-1 comparisons = O(n × m)


    📦 Space Complexity: O(1)

        Explanation:

        - No extra space is used.
        - Only a few variables (i, j, char) are stored — constant space.
*/





/*<----------------------------------- Approach Name: Sorting + Prefix Comparison ----------------------------------->*/

/*
    💡 Idea:

        - By sorting the array, the strings with the smallest difference in characters will be positioned farthest apart 
          (i.e., at the start and end).

        - So the longest common prefix for the entire array must be the common prefix of the first and last strings.


    👇 How It Works (Step-by-Step):

        Input: ["geeksforgeeks", "geeks", "geek", "geezer"]

    🔁 Step 1: Sort the array

        arr.sort();

        After sorting lexicographically: ["geek", "geeks", "geeksforgeeks", "geezer"]

        first = "geek"
        last = "geezer"

    🔁 Step 2: Compare characters of first and last

        Index 0: 'g' === 'g' ✅
        Index 1: 'e' === 'e' ✅
        Index 2: 'e' === 'e' ✅
        Index 3: 'k' !== 'z' ❌

        → Stop at index 3

    ✅ Output: "gee"
*/

const longestCommonPrefixs = (arr) => {

    /* Sort the array of strings */
    arr.sort();

    /* Get the first and last strings after sorting */
    let first = arr[0];
    let last = arr[arr.length - 1];
    let minLength = Math.min(first.length, last.length);

    let i = 0;
    
    /* Find the common prefix between the first and last strings */
    while (i < minLength && first[i] === last[i]) {
        i++;
    }

    /* Return the common prefix */
    return first.substring(0, i);
};
console.log(longestCommonPrefixs(["geeksforgeeks", "geeks", "geek", "geezer"]));


/*
    ⏰ Time Complexity: O(n × log n + m)

        Where: n = number of strings, m = length of the common prefix (worst case: shortest string)
        log n = for sorting

        Breakdown:

        - Sorting takes O(n × log n)
        - Comparing first and last takes O(m)

    📦 Space Complexity: O(1)

        - No extra data structures used (apart from a few variables).
*/