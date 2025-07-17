/*
    Reverse String II    Leetcode Problem - 541
    <--------------->    <-------------------->

    Given a string s and an integer k, reverse the first k characters for every 2k characters counting from the start of 
    the string.

    If there are fewer than k characters left, reverse all of them. If there are less than 2k but greater than or equal to 
    k characters, then reverse the first k characters and leave the other as original.


    Example 1:

        Input: s = "abcdefg", k = 2
        Output: "bacdfeg"

    Example 2:

        Input: s = "abcd", k = 2
        Output: "bacd"
*/

/* Jump 2k step and reverse k elements */

/*
    ✅ Approach:

    - Traverse the string in steps of 2k
    - Reverse the first k characters in each 2k block using two-pointer swap
    - Skip the next k characters
    - Repeat
*/

/*
    ✅ Dry Run

        Input: str = "abcdefg", k = 2

    Step 1: Convert to array: str = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];


    Step 2: Loop over the string in chunks of 2k = 4 characters

        for (let i = 0; i < str.length; i += 2k)

        That means i = 0, i = 4, i = 8...


        🔁 First iteration (i = 0):

            - We're reversing the first k = 2 characters → 'a', 'b'
            mid = Math.floor(2/2) = 1, so 1 swap

            j = 0:
            swap(str[0], str[1])
            str becomes ['b', 'a', 'c', 'd', 'e', 'f', 'g']


        🔁 Second iteration (i = 4):

            Now we reverse the next 2 characters starting from index 4:

            str[4] = 'e', str[5] = 'f'
            Again, 1 swap

            j = 0:
            swap(str[4], str[5])
            str becomes ['b', 'a', 'c', 'd', 'f', 'e', 'g']


        🔁 Third iteration (i = 8):

            i = 8 is out of bounds (str.length = 7), so loop ends.

            Final array: ['b', 'a', 'c', 'd', 'f', 'e', 'g']

    ✅ Output: "bacdfeg"
*/

const reverseStr = (str, k) => {
    str = str.split(""); /* Convert string to array (because strings are immutable) */

    for (let i = 0; i < str.length; i = i + (2 * k)) {
        let len = k; /* The number of characters to reverse */
        let mid = Math.floor(len / 2); /* To reverse using swapping */

        /* Swap the characters within the first k range */
        for (let j = 0; j < mid; j++) {
            [str[i + j], str[i + len - 1 - j]] = [str[i + len - 1 - j], str[i + j]];
        }
    }

    return str.join("");
};
console.log(reverseStr("abcdefg", 2)); // Output: "bacdfeg"

/*
    ⏱️ Time Complexity: O(n)

        Let n = str.length and k is a constant or smaller than n.

        1. Outer loop runs in steps of 2k, so it runs approximately: n/2k times

        2. Inner loop (reversal) runs k/2 times for each outer loop iteration.

            Total operations = n/2k x k/2 = n/4

        So, the total time taken is O(n) (linear), as constants like k are ignored in Big-O notation.


    💾 Space Complexity: O(1)

        1. str.split("") converts the string to an array of characters → uses O(n) space.
        2. The array is modified in-place, so no additional space beyond that.

        If string immutability was not a concern and the input could be mutated, you could do it in-place with O(1) extra space.
*/