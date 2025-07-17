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