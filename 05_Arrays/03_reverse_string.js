/*
    Reverse String   Leetcode Problem - 344
    <------------->  <-------------------->

    Write a function that reverses a string. The input string is given as an array of characters s.

    You must do this by modifying the input array in-place with O(1) extra memory.

    Example 1:

        Input: s = ["h", "e", "l", "l", "o"]
        Output: ["o", "l", "l", "e", "h"]

    Example 2:

        Input: s = ["H", "a", "n", "n", "a", "h"]
        Output: ["h", "a", "n", "n", "a", "H"]
*/

const reverseString = (str) => {
    let n = str.length;
    let halfLen = Math.floor(n / 2);

    for (let i = 0; i < halfLen; i++) {
        [str[i], str[n - 1 - i]] = [str[n - 1 - i], str[i]]
    }

    return str;
};
console.log(reverseString(["h", "e", "l", "l", "o"]));

/*
    🔸 Time Complexity = O(n), loop runs for n / 2 times --> Each iteration swaps two elements — constant time.
    🔸 Space Complexity = O(1), No extra space is used except a temporary array for destructuring during swap.

    In-place reversal, modifying the original array.
*/



const reverseStringUsingPointer = (str) => {
    let start = 0;
    let end = str.length - 1;

    while (start < end) {
        [str[start], str[end]] = [str[end], str[start]];
        start++;
        end--;
    }

    return str;
};
console.log(reverseStringUsingPointer(["H", "a", "n", "n", "a", "h"]));
