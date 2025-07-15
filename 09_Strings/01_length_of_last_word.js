/*
    Length of Last Word    Leetcode Problem - 58
    <----------------->    <-------------------->

    Given a string s consisting of words and spaces, return the length of the last word in the string.

    A word is a maximal substring consisting of non-space characters only.

    Example 1:

        Input: s = "Hello World",  Output: 5
        Explanation: The last word is "World" with length 5.

    Example 2:

        Input: s = "   fly me   to   the moon  ",  Output: 4
        Explanation: The last word is "moon" with length 4.

    Example 3:

        Input: s = "luffy is still joyboy",  Output: 6
        Explanation: The last word is "joyboy" with length 6.
*/

/*<-------------------------------------------- Using Inbuild Methods -------------------------------------------->*/

/*
    trim() --> remove extra space from start and end.

    split(" ") --> gives an array of words.
*/

const lengthOfLastWord = (str) => {
    const result = str.trim().split(" ");
    const lastLength = result.length - 1

    return result[lastLength].length;
};
console.log(lengthOfLastWord("   fly me   to   the moon  ")); /* Output: 4 */




/*<----------------------------=----- Two-Pointer / Reverse Traversal Technique ---------------------------------->*/

/*
    🧠 Behind the Approach (Why It Works)

    1. str.length - 1 starts from the end of the string.
    2. First loop skips any trailing spaces.
    3. Second loop counts non-space characters (i.e. the last word).
    4. No need to split the string into an array, so it's space-efficient.
*/

/*
    Input: "   fly me   to   the moon  "

    🔍 Step-by-Step Execution

        1. Initial Setup

        let n = str.length - 1;  ---> last index


        Input string: "   fly me   to   the moon  "
        Length = 30, so n = 29


    2. Trim trailing spaces (while loop #1)

        while (n >= 0) {
            if (str[n] != " ") break;
            --n;
        }


        Characters at the end (indexes 29, 28) are spaces, so:

            str[29] = ' ', so n = 28
            str[28] = ' ', so n = 27
            str[27] = 'n' → not space → break

        🟢 n = 27 (pointing to last non-space character = 'n' from "moon")


    3. Count characters of the last word (while loop #2)

        let count = 0;
        while (n >= 0) {
            if (str[n] === " ") break;
            --n;
            ++count;
        }


        Now count the characters of the last word:

            str[27] = 'n' → count = 1, n = 26
            str[26] = 'o' → count = 2, n = 25
            str[25] = 'o' → count = 3, n = 24
            str[24] = 'm' → count = 4, n = 23
            str[23] = ' ' → break

        🟢 Final count = 4

    ✅ Final Output: return count;  --->  4
*/

const lengthOfLastWords = (str) => {
    /* trim all the spaces at the end */
    let n = str.length - 1;

    while (n >= 0) {
        if (str[n] != " ") break;
        --n;
    }

    /* Count the character till you reach a space */
    let count = 0;
    while (n >= 0) {
        if (str[n] === " ") break;
        --n;
        ++count;
    }

    return count;
};
console.log(lengthOfLastWords("Hello World")); // Output: 5
console.log(lengthOfLastWords("   fly me   to   the moon  ")); // Output: 4


/*
    ⏱️ Time Complexity: O(n), Where n is the length of the input string.

        - The function scans the string once from right to left.
        - In the worst case, both loops together iterate through all characters once.
        - No nested loops or recursion.

        So, Time Complexity = O(n)
    

    💾 Space Complexity: O(1)

        - The function uses only a few integer variables: n, count.
        - No extra data structures like arrays, stacks, or objects are used.

        So, Space Complexity = O(1) (constant space)
*/




/*<--------------------------------- Reverse Traversal with Flag-Based Word Counting --------------------------------->*/

/*
    📘 Input: "   fly me   to   the moon  ", Length = 30

    Last non-space character is at index 27 (the 'n' in "moon")


    📊 Dry Run Table

        | Step |  i  | str[i] |  count  |               Action                   |
        |------|-----|--------|---------|----------------------------------------|
        | 1    | 29  | ' '    | 0       | Skip (still trailing space)            |
        | 2    | 28  | ' '    | 0       | Skip                                   |
        | 3    | 27  | 'n'    | 1       | Count incremented                      |
        | 4    | 26  | 'o'    | 2       | Count incremented                      |
        | 5    | 25  | 'o'    | 3       | Count incremented                      |
        | 6    | 24  | 'm'    | 4       | Count incremented                      |
        | 7    | 23  | ' '    | 4       | Break (we finished counting last word) |

    ✅ Final Output: count = 4 → return 4
*/


/*
    🔁 Flow Approach:

    - Skipped all trailing spaces
    - Counted characters of last word (moon)
    - Stopped on space after the last word
    - Returned the character count of the last word
*/

const LengthOfLastWords = (str) => {
    let count = 0;

    for (let i = str.length - 1; i >= 0; i--) {
        if (str[i] !== " ") {
            count++;
        } else if (count > 0) {
            break;
        }
    }

    return count;
};

console.log(LengthOfLastWords("   fly me   to   the moon  ")); // Output: 4

/*
    ⏱️ Time Complexity: O(n), Where n is the length of the input string.

        - The loop runs from the end of the string to the beginning (i = str.length - 1 to i = 0).
        - In the worst case, the entire string is traversed (e.g., "word" or all spaces).
        - No nested loops or function calls.


    💾 Space Complexity: O(1)

        - Only a few variables are used: count and i.
        - No arrays, no extra memory allocation.
*/