/*
    Find Words Containing Character    Leetcode Problem - 2942
    <----------------------------->    <--------------------->

    You are given a 0-indexed array of strings words and a character x.

    Return an array of indices representing the words that contain the character x.

    Note that the returned array may be in any order.

 
    Example 1:

        Input: words = ["leet", "code"],  x = "e",  Output: [0, 1]

        Explanation: "e" occurs in both words: "leet", and "code". Hence, we return indices 0 and 1.

    Example 2:

        Input: words = ["abc", "bcd", "aaaa", "cbc"],  x = "a",  Output: [0, 2]

        Explanation: "a" occurs in "abc", and "aaaa". Hence, we return indices 0 and 2.

    Example 3:

        Input: words = ["abc", "bcd", "aaaa", "cbc"],  x = "z",  Output: []

        Explanation: "z" does not occur in any of the words. Hence, we return an empty array.
*/

/*<-------------------------------------------- Using Inbuild Methods -------------------------------------------->*/

const findWordsContaining = (words, x) => {
    let result = [];

    for (let i = 0; i < words.length; i++) {
        if (words[i].includes(x)) {
            result.push(i);
        }
    }

    return result;
};
console.log(findWordsContaining(["leet", "code"], "e")); // Output: [0, 1]





/*<---------------------------------------- Without Using Inbuild Methods ---------------------------------------->*/

/*
    📘 Input: words = ["abc", "bcd", "aaaa", "cbc"],  x = "a"


    🧾 Dry Run Table

    |  i (word index)  | words[i] |   Inner Loop (j) Checks                     | Match Found? |       Action       |
    |------------------|----------|---------------------------------------------|--------------|--------------------|
    | 0                | "abc"    | 'a' === 'a' ✅ → Break loop                | ✅           | Push 0 to result   |
    | 1                | "bcd"    | 'b' !== 'a', 'c' !== 'a', 'd' !== 'a'       | ❌           | Skip               |
    | 2                | "aaaa"   | 'a' === 'a' ✅ → Break loop                | ✅           | Push 2 to result    |
    | 3                | "cbc"    | 'c' !== 'a', 'b' !== 'a', 'c' !== 'a'       | ❌           | Skip               |


    ✅ Final Output: result = [0, 2]
*/


/*
    🧠 Approach Explanation:

    - The function searches each word character-by-character.
    - If any character equals x, it pushes the word's index (i) to the result.
    - Breaks inner loop once a match is found to avoid pushing the same index multiple times.
*/

const findWordsContainings = (words, x) => {
    let result = [];

    for (let i = 0; i < words.length; i++) {
        for (let j = 0; j < words[i].length; j++) {
            if (words[i][j] === x) {
                result.push(i);
                break;
            }
        }
    }

    return result;
};
console.log(findWordsContainings(["abc", "bcd", "aaaa", "cbc"], "z")); // Output: []
console.log(findWordsContainings(["abc", "bcd", "aaaa", "cbc"], "a")); // Output: [0, 2]


/*
    🔍 Let:

        - n = number of words → words.length
        - m = average length of each word → words[i].length


    ⏱️ Time Complexity: O(n × m)

        - Outer loop runs n times.
        - Inner loop runs up to m times per word (in the worst case, when x is not found).
        - In the best case, if x is found early in the word, inner loop breaks early — but we consider worst-case for time complexity.


    💾 Space Complexity: O(k), Where k ≤ n is the number of matches found (indexes stored in result).

        - result array stores indexes of words that contain x.
        - In the worst case, all n words contain x, so we store n indexes.


        If you consider input size only: O(n) (output is proportional to input size).
        If no match is found: O(0)
*/