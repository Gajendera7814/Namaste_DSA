/*
    Valid Palindrome     Leetcode Problem - 125
    <--------------->    <--------------------->

    A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all
    non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

    Given a string s, return true if it is a palindrome, or false otherwise.

    Example 1:

        Input: s = "A man, a plan, a canal: Panama",  Output: true

        Explanation: "amanaplanacanalpanama" is a palindrome.

    Example 2:

        Input: s = "race a car",  Output: false

        Explanation: "raceacar" is not a palindrome.

    Example 3:

        Input: s = " ",  Output: true

        Explanation: s is an empty string "" after removing non-alphanumeric characters.
        Since an empty string reads the same forward and backward, it is a palindrome.
*/

/*
    🔸 Input: str = "A man, a plan, a canal: Panama"
    
    🔸 Step 1: Convert to lowercase

        str = str.toLowerCase();  ---> str = "a man, a plan, a canal: panama"
    

    🔸 Step 2: Initialize variables

        let reverseStr = "";   ---> stores the reverse of alphanumeric characters
        let filteredStr = "";  ---> stores the original sequence of alphanumeric characters
        

    🔁 Step 3: Loop through each character and build filtered & reverse strings

        We check if each character is alphanumeric using match(/[a-z0-9]/i).

        Let’s go through the characters:

        | Character | Is Alphanumeric? | filteredStr             | reverseStr                                   |
        | --------- | ---------------- | ------------------------| ---------------------------------------------|
        | 'a'     | ✅ Yes            | 'a'                     | 'a'                                          |
        | ' '     | ❌ No             | —                       | —                                            |
        | 'm'     | ✅ Yes            | 'am'                    | 'm' + 'a' → 'ma'                             |
        | 'a'     | ✅ Yes            | 'ama'                   | 'a' + 'ma' → 'ama'                           |
        | 'n'     | ✅ Yes            | 'aman'                  | 'n' + 'ama' → 'nama'                         |
        | ','     | ❌ No             | —                       | —                                            |
        | ' '     | ❌ No             | —                       | —                                            |
        | 'a'     | ✅ Yes            | 'amana'                 | 'a' + 'nama' → 'anama'                       |
        | ' '     | ❌ No             | —                       | —                                            |
        | 'p'     | ✅ Yes            | 'amanap'                | 'p' + 'anama' → 'panama'                     |
        | 'l'     | ✅ Yes            | 'amanapl'               | 'l' + 'panama' → 'lpanama'                   |
        | 'a'     | ✅ Yes            | 'amanapla'              | 'a' + 'lpanama' → 'alpanama'                 |
        | 'n'     | ✅ Yes            | 'amanaplan'             | 'n' + 'alpanama' → 'nalpanama'               |
        | ','     | ❌ No             | —                       | —                                            |
        | ' '     | ❌ No             | —                       | —                                            |
        | 'a'     | ✅ Yes            | 'amanaplana'            | 'a' + 'nalpanama' → 'analpanama'             |
        | ' '     | ❌ No             | —                       | —                                            |
        | 'c'     | ✅ Yes            | 'amanaplanac'           | 'c' + 'analpanama' → 'canalpanama'           |
        | 'a'     | ✅ Yes            | 'amanaplanaca'          | 'a' + 'canalpanama' → 'acanalpanama'         |
        | 'n'     | ✅ Yes            | 'amanaplanacan'         | 'n' + 'acanalpanama' → 'nacanalpanama'       |
        | 'a'     | ✅ Yes            | 'amanaplanacana'        | 'a' + 'nacanalpanama' → 'anacanalpanama'     |
        | 'l'     | ✅ Yes            | 'amanaplanacanal'       | 'l' + 'anacanalpanama' → 'lanacanalpanama'   |
        | ':'     | ❌ No             | —                       | —                                            |
        | ' '     | ❌ No             | —                       | —                                            |
        | 'p'     | ✅ Yes            | 'amanaplanacanalp'      | 'p' + 'lanacanalpanama' → 'planacanalpanama' |
        | 'a'     | ✅ Yes            | 'amanaplanacanalpa'     | 'a' + ... → 'aplanacanalpanama'              |
        | 'n'     | ✅ Yes            | 'amanaplanacanalpan'    | 'naplanacanalpanama'                         |
        | 'a'     | ✅ Yes            | 'amanaplanacanalpana'   | 'anaplanacanalpanama'                        |
        | 'm'     | ✅ Yes            | 'amanaplanacanalpanam'  | 'manaplanacanalpanama'                       |
        | 'a'     | ✅ Yes            | 'amanaplanacanalpanama' | 'amanaplanacanalpanama'                      |


    🔸 Step 4: Final comparison
            
        reverseStr === filteredStr

        Both are: "amanaplanacanalpanama"

    ✅ So it returns true.
*/


/*
    ✅ Approach: This function:

    - Filters out non-alphanumeric characters
    - Converts everything to lowercase
    - Reverses only the filtered characters
    - Checks if it reads the same forwards and backwards
*/

const isPalindrome = (str) => {
    str = str.toLowerCase();
    let reverseStr = "";
    let filteredStr = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i].match(/[a-z0-9]/i)) {
            filteredStr += str[i];
            reverseStr = str[i] + reverseStr;
        }
    }

    return reverseStr === filteredStr;
};

console.log(isPalindrome("A man, a plan, a canal: Panama"));  // Output: true

/*
    ⏱️ Time Complexity

        Let: n = str.length

        🔹 str.toLowerCase() → O(n)

            Every character is converted to lowercase.

        🔹 for loop runs once over n characters → O(n)

            Inside the loop:

            - match(/[a-z0-9]/i) is a regex test, which takes O(1) time per character.
            - filteredStr += str[i] appends one character → O(1) amortized (though string concatenation is costly in some languages).
            - reverseStr = str[i] + reverseStr prepends one character → O(n) in JavaScript due to string immutability and
              creation of a new string every time (because prepending requires shifting all characters).

            So for n characters, the string prepending operation becomes O(n²) in worst case.

        🔹 Final comparison reverseStr === filteredStr → O(n)

        ⛔️ Total Time Complexity: O(n²)

            Mainly because of this line: reverseStr = str[i] + reverseStr; ---> costly string prepending


    💾 Space Complexity: O(n)

        - str.toLowerCase() creates a new string → O(n)
        - filteredStr and reverseStr can grow up to size n → O(n) each

        So total auxiliary space used: O(n)
*/





/*<-------------------------------------------- Using 2-Pointer Approach -------------------------------------------->*/


/*
    🔁 Dry Run

    Input: "race a car"

    Step 1: Convert to lowercase: "race a car" → "race a car"

    Initialize: i = 0, j = 9 (str.length - 1)


    | i | str[i] | j | str[j] | Action                                    |
    |---|--------|---|--------|-------------------------------------------|
    | 0 |  'r'   | 9 |  'r'   | 'r' === 'r' → i++, j--                    |
    | 1 |  'a'   | 8 |  'a'   | 'a' === 'a' → i++, j--                    |
    | 2 |  'c'   | 7 |  ' '   | space is non-alphanumeric → j-- → j = 6   |
    | 2 |  'c'   | 6 |  'c'   | 'c' === 'c' → i++, j--                    |
    | 3 |  'e'   | 5 |  ' '   | space is non-alphanumeric → j-- → j = 4   |
    | 3 |  'e'   | 4 |  'a'   | 'e' !== 'a' → return false ❌             |


    ❌ Output: false
*/

/*
    ✅ Approach Used: Two-Pointer Technique

    - One pointer starts from the beginning i, the other from the end j.
    - Ignore non-alphanumeric characters using RegEx: /[a-z0-9]/i
    - Compare both characters; if they match, move both pointers inward.
    - If at any point characters don’t match, return false.
    - If the loop ends, it’s a palindrome → return true.
*/

const isValidPalindrome = (str) => {
    str = str.toLowerCase();
    let i = 0;
    let j = str.length - 1;

    while (i < j) {
        if (!str[i].match(/[a-z0-9]/i)) {           /* Skip non-alphanumeric from left */
            i++;
        } else if (!str[j].match(/[a-z0-9]/i)) {    /* Skip non-alphanumeric from right */
            j--;
        } else if (str[i] === str[j]) {             /* If chars match, move inward */
            i++;
            j--;
        } else {                                    /* If chars don't match, return false */
            return false;
        }
    }

    return true;
};
console.log(isValidPalindrome(" ")); // Output: true
console.log(isValidPalindrome("race a car")); // Output: false

/*
    ⏱️ Time Complexity: O(n)

        - str.toLowerCase() takes O(n) time where n is the length of the input string.
        - The while loop traverses the string from both ends using two pointers i and j.
        - Each character is checked at most once, so the loop runs in O(n) time.
        - The RegEx .match(/[a-z0-9]/i) inside the loop is constant time for each character.

    👉 Total time complexity: O(n) + O(n) = O(n)


    💾 Space Complexity: O(1)

        - No extra data structures are created.
        - Only a few variables (i, j, and the modified str) are used.
        - str.toLowerCase() may create a new string, but still counts as O(1) auxiliary space.

    👉 Total space complexity: O(1)
*/