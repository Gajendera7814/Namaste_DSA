/*
    Generate All Subsets of a String
    <------------------------------->

    Given a string str, your task is to generate all possible subsets of the string. A subset is any combination of characters from 
    the string, and the order of characters does not matter in a subset. You need to return a list containing all subsets of the 
    input string, including the empty subset and the subset that includes all the characters.

    Input:- "abc",  Output:- [ " ", "a", "b", "c", "ab", "bc", "ac", "abc"]

    No of output = 2ⁿ = 2³ = 8,  n is the length of the string.
*/

const generateSubset = (str, ans = "") => {
    /* Base Case */
    if (str.length === 0) {
        console.log(ans);
        return;
    }

    /* Recursive Cases */
    generateSubset(str.slice(1), ans + str[0]); /* Include the first character */
    generateSubset(str.slice(1), ans);          /* Exclude the first character */
};
generateSubset("abc");

/* Output:- 

    abc
    ab
    ac
    a
    bc
    b
    c
    ""
*/




/*<------------------------------------------- Store Results in an Array ------------------------------------------->*/

const GenerateSubset = (str, ans = "", result = []) => {
    /* Base Case */
    if (str.length === 0) {
        result.push(ans);
        return result;
    }

    /* Recursive Cases */
    GenerateSubset(str.slice(1), ans + str[0], result); /* Include the first character */
    GenerateSubset(str.slice(1), ans, result);          /* Exclude the first character */

    return result;
};
console.log(GenerateSubset("abc"));

/* Output:- [ 'abc', 'ab', 'ac', 'a', 'bc', 'b', 'c', '' ] */

/*
    🕒 Time Complexity

        ✅ Number of recursive calls: Each character generates 2 choices (include/exclude), so for a string of length n:

            Number of calls = 2ⁿ

        ✅ Work in each call:

            - str.slice(1) takes O(k) time where k is the current string length (due to string copying).
            - ans + str[0] takes O(k) time as well.

            So, at each level, you are doing O(n) work per call.

        ⏱️ Total Time = 2ⁿ x O(n) = O(n.2ⁿ)


    🧠 Space Complexity

        ✅ Stack Space (Recursive Depth): Maximum depth of the recursion tree is n (length of the input string), so:

            O(n) stack space

        ✅ Output Space: You are storing all subsets (total = $2^n$), and each subset can be up to n characters long:

            Output size = O(n.2ⁿ)

    ✅ Final Complexity:

        | Metric            | Big-O     |
        |-------------------|-----------|
        | ⏱️ Time           | O(n.2ⁿ)   |
        | 🧠 Space (Stack)  | O(n)      |
        | 📦 Space (Result) | O(n.2ⁿ)   |
*/