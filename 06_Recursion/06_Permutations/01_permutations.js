/*
    Permutations
    <----------->

    Problem Statement: Generate Permutations of a String

    Given a string S, generate all possible permutations of its characters. A permutation of a string is an arrangement of 
    its characters in all possible orders. Each character must appear exactly once in every permutation.

    Example 1:
        
        Input: "abc"  
    
        Output: Print all possible permutations of the string S.

        "abc"
        "acb"
        "bac"
        "bca"
        "cab"
        "cba"

    Example 2:

        Input: "xy", 
        
        Output: 
        "xy"
        "yx"
*/

const generatePermutations = (str, currPos = "") => {
     /* Base case: Print the permutation */
    if (str.length === 0) {
        console.log(currPos);
        return;
    }

    for (let index = 0; index < str.length; index++) {
        const remainingString = str.substring(0, index) + str.substring(index + 1); /* Remove the current character */
        const nextPermutation = currPos + str[index]; /* Add the current character to the result */
        generatePermutations(remainingString, nextPermutation); /* Recursive call with the updated strings */
    }
};
generatePermutations("abc");

/*
    Output: 
    "abc"
    "acb"
    "bac"
    "bca"
    "cab"
    "cba"
*/

/*

    ⏱ Time Complexity: O(n!)

        - At each level of recursion, the loop runs n, n-1, n-2, ..., 1 times.
        - This results in n! total recursive calls.
        - Additionally, string concatenation (+) and substring() operations inside each call take up to O(n), making the 
          actual upper-bound:

        👉 Time = O(n × n!)

        But we often express permutation generation as O(n!), since that's the number of unique permutations.


    🧠 Space Complexity: O(n)

        - The maximum depth of the call stack is n (one level per character in the original string).
        - No extra data structures are used (just local strings and function calls).

        👉 Space = O(n)

        If you store the permutations in an array instead of printing them, then space becomes:

        👉 O(n × n!) — for storing all permutations, each of length n.


    Example: "abc":

        Output: abc, acb, bac, bca, cab, cba
        Total: 3! = 6 permutations
        Max recursion depth: 3
*/


/*<------------------------------------------- Store Results in an Array ------------------------------------------->*/

const generatePermutation = (str, currPos = "", result = []) => {
    if (str.length === 0) {
        result.push(currPos);
        return;
    }

    for (let index = 0; index < str.length; index++) {
        const remainingString = str.slice(0, index) + str.slice(index + 1);
        const nextPermutation = currPos + str[index];
        generatePermutation(remainingString, nextPermutation, result);
    }

    return result;
};
console.log(generatePermutation("abc")); // Output: [ 'abc', 'acb', 'bac', 'bca', 'cab', 'cba' ]
