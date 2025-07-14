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
