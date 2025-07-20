/*
    Valid Anagram     Leetcode Problem - 242
    <------------>    <--------------------->

    Given two strings s and t, return true if t is an anagram of s, and false otherwise.

    Anagram:- An anagram is a word or phrase formed by rearranging the letters of a different word or phrase, using all the 
    original letters exactly once.

    Example 1:

        Input: s = "anagram", t = "nagaram"

        Output: true

    Example 2:

        Input: s = "rat", t = "car"

        Output: false
*/


/*<---------------------------------------------- Using Built-In Method ---------------------------------------------->*/

const isAnagrams = (s, t) => {
    if (s.length !== t.length) return false;

    return s.split('').sort().join('') === t.split('').sort().join('');
};
console.log(isAnagrams("rat", "car"));         /* Output: false */
console.log(isAnagrams("anagram", "nagaram")); /* Output: true */

/*
    🧠 Step-by-Step Breakdown:

        For both s and t:

        1. split('') – Converts string to array → O(n)
        2. sort() – Sorts array → O(n log n)
        3. join('') – Joins array back to string → O(n)
        4. === – Compares two strings of length n → O(n)


    ⏰ Time Complexity: O(n log n)

        - Dominated by the sorting step for both strings:

            - First string: O(n log n)
            - Second string: O(n log n)

        - Combined: O(n log n)


    📦 Space Complexity: O(n)

        - Each split() creates an array of size n
        - Sorting requires temporary space in most engines (like Timsort)
        - join() creates a new string of size n
        - So space used = O(n) for each string → overall O(n)
*/




/*<------------------------------------------------ Using Hash Table ------------------------------------------------>*/

/*
    Given Input: s = "anagram",  t = "nagaram"

    🔁 Step 1: 
        
        Check Length --> s.length = 7,  t.length = 7, Both are equal --→ Continue

    🔁 Step 2: Build Character Frequency Table for s

        | Character | Count |
        |-----------|-------|
        |  'a'      | 3     |
        |  'n'      | 1     |
        |  'g'      | 1     |
        |  'r'      | 1     |
        |  'm'      | 1     |

        Final  object: { a: 3, n: 1, g: 1, r: 1, m: 1 }


    🔁 Step 3: Verify Characters in t
        
        Loop through t = "nagaram" and decrease counts.

        |   Character t[i])  |  charCount[char] Before |   charCount[char] After  | Valid? |
        |--------------------|-------------------------|--------------------------|--------|
        |   'n'              | 1                       |    0                     | ✅ Yes |
        |   'a'              | 3                       |    2                     | ✅ Yes |
        |   'g'              | 1                       |    0                     | ✅ Yes |
        |   'a'              | 2                       |    1                     | ✅ Yes |
        |   'r'              | 1                       |    0                     | ✅ Yes |
        |   'a'              | 1                       |    0                     | ✅ Yes |
        |   'm'              | 1                       |    0                     | ✅ Yes |

        After processing t, charCount becomes: { a: 0, n: 0, g: 0, r: 0, m: 0 }

        Since all values are 0, both strings have the same characters in the same frequency.

    🔁 Step 4: Return Result

        - Since charCount is balanced (all values are 0), return true.
*/

/*
    📦 Approach:

    1. First check if both strings have equal length.
    2. Count characters of string s in a map.
    3. Decrease the count using string t.
    4. If counts mismatch at any point → return false.

*/

const isAnagram = (s, t) => {
    if (s.length !== t.length) return false;

    const charCount = {};

    for (let char of s) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    for (let char of t) {
        if (!charCount[char] || charCount[char] < 0) {
            return false;
        }
        charCount[char]--;
    }

    return true;
};
console.log(isAnagram("rat", "car"));         /* Output: false */
console.log(isAnagram("anagram", "nagaram")); /* Output: true */

/*
    ⏰ Time Complexity: O(n)

        - Let n be the length of the strings (s.length == t.length).
        - First loop: O(n) to build frequency map.
        - Second loop: O(n) to validate frequency.
    
        Total: O(n + n) = O(n)


    📦 Space Complexity: O(1) (technically O(k))

        - You use a fixed-size charCount object.
        - In most cases, characters are lowercase English letters → max 26 entries.
        - So space is O(1) if the character set is fixed (like lowercase a–z).
        - Otherwise, if arbitrary Unicode characters: O(k), where k is the number of unique characters in s.
*/
