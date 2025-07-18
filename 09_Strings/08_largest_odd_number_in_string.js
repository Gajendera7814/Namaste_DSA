/*
    Largest Odd Number in String     Leetcode Problem - 1903
    <-------------------------->     <---------------------->

    You are given a string num, representing a large integer. Return the largest-valued odd integer (as a string) that 
    is a non-empty substring of num, or an empty string "" if no odd integer exists.

    A substring is a contiguous sequence of characters within a string.


    Example 1:

        Input: num = "52",  Output: "5"
        Explanation: The only non-empty substrings are "5", "2", and "52". "5" is the only odd number.

    Example 2:

        Input: num = "4206",  Output: ""
        Explanation: There are no odd numbers in "4206".

    Example 3:

        Input: num = "35427",  Output: "35427"
        Explanation: "35427" is already an odd number.
*/

/*
    🔁 Dry Run with Input: "521004"

    Initial values:  num = "521004",  n = num.length - 1 = 5


        | Step | n | num[n] | Is Odd? (% 2 == 1) | Action               |
        |------|---|--------|--------------------|----------------------|
        | 1    | 5 |  '4'   | 4 % 2 == 0 → ❌    | n → 4                |
        | 2    | 4 |  '0'   | 0 % 2 == 0 → ❌    | n → 3                |
        | 3    | 3 |  '0'   | 0 % 2 == 0 → ❌    | n → 2                |
        | 4    | 2 |  '1'   | 1 % 2 == 1 → ✅    | Return "521" (0–2)   |

    ✅ Output: "521"
*/


/*
    📌 Explanation:

    - We're scanning from the rightmost digit.
    - We look for the first odd digit.
    - Once found, we return the substring from start to that digit.
    - "521004" → rightmost odd digit is '1' at index 2 → so return "521".
*/

const largestOddNumber = (num) => {
    let n = num.length - 1;

    while (n >= 0) {
        if (Number(num[n]) % 2 == 1) {
            return num.substring(0, n + 1);
        }
        n--;
    }

    return "";
};
console.log(largestOddNumber("52"));
console.log(largestOddNumber("4206"));
console.log(largestOddNumber("35427"));
console.log(largestOddNumber("521004"));
console.log(largestOddNumber("524012"));


/*
    ⏱️ Time Complexity: O(n)

        Let n be the length of the input string num.

        - The while loop may check each digit once from right to left → Worst case: all digits are even → loop runs n times.
        - Inside the loop:

            - Number(num[n]) % 2 takes constant time.
            
        - If an odd digit is found at position i, num.substring(0, i + 1) takes O(i + 1) time, which is still O(n) in worst case.

    👉 So overall: Time Complexity = O(n)


    💾 Space Complexity: O(n)

        - No extra arrays or data structures are created.
        - But if a substring is returned, it creates a new string of up to n characters.

    👉 So: Space Complexity = O(n) (for the returned substring)
*/