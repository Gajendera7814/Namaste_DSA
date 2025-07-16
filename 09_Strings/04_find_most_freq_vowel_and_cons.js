/*
    Find Most Frequent Vowel and Consonant     Leetcode Problem - 3541
    <------------------------------------>     <---------------------->

    You are given a string s consisting of lowercase English letters ('a' to 'z').

    Your task is to:

        - Find the vowel (one of 'a', 'e', 'i', 'o', or 'u') with the maximum frequency.
        - Find the consonant (all other letters excluding vowels) with the maximum frequency.

    Return the sum of the two frequencies.

    Note: If multiple vowels or consonants have the same maximum frequency, you may choose any one of them. 
    If there are no vowels or no consonants in the string, consider their frequency as 0.

    The frequency of a letter x is the number of times it occurs in the string.
 

    Example 1:

        Input: s = "successes",  Output: 6

        Explanation:

            The vowels are: 'u' (frequency 1), 'e' (frequency 2). The maximum frequency is 2.
            The consonants are: 's' (frequency 4), 'c' (frequency 2). The maximum frequency is 4.
            The output is 2 + 4 = 6.


    Example 2: Input: s = "aeiaeia",  Output: 3

        Explanation:

        The vowels are: 'a' (frequency 3), 'e' ( frequency 2), 'i' (frequency 2). The maximum frequency is 3.
        There are no consonants in s. Hence, maximum consonant frequency = 0.
        The output is 3 + 0 = 3.
*/


/*
    🔍 Problem Summary

    You're given a string, and the goal is to:

    1. Count frequency of each character.
    2. Among vowels → find the character with maximum frequency.
    3. Among consonants → find the character with maximum frequency.
    4. Return the sum of those two maximum frequencies.
*/


/*
    🔢 Input: str = "successes"


    🔄 Step-by-step Execution

        🔹 Step 1: Initialize frequency map

            let freq = {};

            | Character | Updated freq                 |
            |-----------|------------------------------|
            |   'u'     |  { s: 1, u: 1 }              |
            |   's'     |  { s: 1 }                    |
            |   'c'     |  { s: 1, u: 1, c: 1 }        |
            |   'c'     |  { s: 1, u: 1, c: 2 }        |
            |   'e'     |  { s: 1, u: 1, c: 2, e: 1 }  |
            |   's'     |  { s: 2, u: 1, c: 2, e: 1 }  |
            |   's'     |  { s: 3, u: 1, c: 2, e: 1 }  |
            |   'e'     |  { s: 3, u: 1, c: 2, e: 2 }  |
            |   's'     |  { s: 4, u: 1, c: 2, e: 2 }  |

        ✅ Final freq: { s: 4, u: 1, c: 2, e: 2 }


    🔹 Step 2: Prepare vowel list and max counters


        let vowels = ['a', 'e', 'i', 'o', 'u'];
        let maxVowel = 0;
        let maxConsonant = 0;


    🔹 Step 3: Loop through all characters in freq map

        We loop over: ["s", "u", "c", "e"]

            → key = 's' (not a vowel)

        maxConsonant = Math.max(0, 4) = 4

            → key = 'u' (vowel)

        maxVowel = Math.max(0, 1) = 1

            → key = 'c' (not a vowel)

        maxConsonant = Math.max(4, 2) = 4 (no change)

            → key = 'e' (vowel)

        maxVowel = Math.max(1, 2) = 2


    🔚 Step 4: Return result: return maxVowel + maxConsonant = 2 + 4 = 6


    💡 Summary:-

    Most frequent vowel = 'e' → 2 times
    Most frequent consonant = 's' → 4 times
    Sum = 2 + 4 = 6
*/

const maxFreqSum = (str) => {
    let freq = {};

    for (let i = 0; i < str.length; i++) {
        freq[str[i]] = (freq[str[i]] || 0) + 1
    }

    let vowels = ['a', 'e', 'i', 'o', 'u'];
    let maxVowel = 0;
    let maxConsonant = 0;

    let keys = Object.keys(freq);

    for (let i = 0; i < keys.length; i++) {
        if (vowels.includes(keys[i])) {
            maxVowel = Math.max(maxVowel, freq[keys[i]]);
        } else {
            maxConsonant = Math.max(maxConsonant, freq[keys[i]]);
        }
    }

    return maxVowel + maxConsonant;
};
console.log(maxFreqSum("aeiaeia")); // Output: 3
console.log(maxFreqSum("successes")); // Output: 6

/*
    ⏱️ Time Complexity: O(n + k) ≈ O(n), since k is small and bounded (max 26)

        Let n = str.length, k = number of unique characters in str (i.e. Object.keys(freq).length, at most 26 for lowercase letters).

        Step-by-step:

            1. Building the frequency map:

                for (let i = 0; i < str.length; i++)  --> Time: O(n)


            2. Object.keys(freq)  --> O(k)

                - At most 26 keys (unique characters)
                Time: O(k), where k ≤ 26


            3. Loop through keys to find max vowel/consonant:

                for (let i = 0; i < keys.length; i++)  --> O(k)

                    - Each includes() on vowels array is O(1) (small array of 5 vowels)
                    Time: O(k)


    🧠 Space Complexity: O(k) ≈ O(1), Since k is bounded and does not grow with n in English alphabet

        1. freq object stores frequency of each unique character.

            - Max size: 26 (for lowercase English letters)
            Space: O(k) ≈ O(1)

        2. Vowel list is constant: ['a', 'e', 'i', 'o', 'u']

            Space: O(1)

        3. Other variables: max counters, keys array → O(k)
*/