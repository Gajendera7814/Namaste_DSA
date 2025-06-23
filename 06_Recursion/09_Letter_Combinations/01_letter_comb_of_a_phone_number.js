/*
    Letter Combinations of a Phone Number   Leetcode Problem - 17
    <----------------------------------->   <------------------->

    Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent.
    Return the answer in any order.

    A mapping of digits to letters (just like on the telephone buttons) is given below. Note that 1 does not map to any letters.

    Input: digits = "",  Output: []

    Input: digits = "2",  Output: ["a", "b", "c"]

    Input: digits = "23",  Output: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]
*/

/*
    Dry Run: letterCombinations("23")

    🔢 Mapping:

        2 → "abc"
        3 → "def"

        So we want to generate all combinations of 1 letter from "abc" followed by 1 letter from "def".

    🔄 Dry Run:

        Initial Call: letterCombinations("23", "", [])

        firstDigit = "2"
        restOfDigits = "3"
        charactersForDigit = "abc"

    Now we loop over "abc":


        Loop 1 (i = 0, char = 'a')

            letterCombinations("3", "a", results)

            firstDigit = "3"
            restOfDigits = ""
            charactersForDigit = "def"

            Loop over "def":

            'a' + 'd' → "ad" ✅
            'a' + 'e' → "ae" ✅
            'a' + 'f' → "af" ✅

        
        Loop 2 (i = 1, char = 'b')

            letterCombinations("3", "b", results)

            'b' + 'd' → "bd" ✅
            'b' + 'e' → "be" ✅
            'b' + 'f' → "bf" ✅

    
        Loop 3 (i = 2, char = 'c')

            letterCombinations("3", "c", results)

            'c' + 'd' → "cd" ✅
            'c' + 'e' → "ce" ✅
            'c' + 'f' → "cf" ✅

        
        ✅ Final results Array: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]


    🧠 Summary:

        For n digits, total combinations = product of characters mapped to each digit.
        For "23" → 3 letters × 3 letters = 9 combinations
*/

const getCharactersForDigit = (digit) => {
    if (digit === "2") {
        return "abc";
    } else if (digit === "3") {
        return "def";
    } else if (digit === "4") {
        return "ghi";
    } else if (digit === "5") {
        return "jkl";
    } else if (digit === "6") {
        return "mno";
    } else if (digit === "7") {
        return "pqrs";
    } else if (digit === "8") {
        return "tuv";
    } else if (digit === "9") {
        return "wxyz";
    } else {
        return "";
    }
};

const letterCombinations = (digits, ans = "", results = []) => {
    /* Base Case: If no more digits remain, add the combination to results */
    if (digits.length === 0) {
        results.push(ans);
        return results;
    }

    /* Extract the first digit and the remaining digits */
    const firstDigit = digits.charAt(0);
    const restOfDigits = digits.substring(1);

    /* Get characters corresponding to the current digit */
    const charactersForDigit = getCharactersForDigit(firstDigit);

    /* Recursively build combinations by iterating over possible characters */
    for (let i = 0; i < charactersForDigit.length; i++) {
        letterCombinations(restOfDigits, ans + charactersForDigit.charAt(i), results);
    }

    return results;
};
console.log(letterCombinations(""));   // Output: ['']
console.log(letterCombinations("2"));  // Output: [ 'a', 'b', 'c' ]
console.log(letterCombinations("23")); // Output: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]

/*
    ⏱ Time Complexity: O(k ** n)
​    🧠 Space Complexity: O(n⋅k ** n)
*/
