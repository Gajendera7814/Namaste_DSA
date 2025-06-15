/*
    Move Zeroes     Leetcode Problem - 283
    <---------->    <-------------------->

    Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.

    Note that you must do this in-place without making a copy of the array.

    Example 1:

        Input: nums = [0, 1, 0, 3, 12],  Output: [1, 3, 12, 0, 0]

    Example 2:

        Input: nums = [0],  Output: [0]
*/

/*<------------------------------------- Brute Force Approach ------------------------------------->*/


const moveZerosToEnd = (arr) => {
    let temp = [];

    /* Loop through the array and push non-zero elements to temp */
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] != 0) {
            temp.push(arr[i]);
        }
    }

    /* Get the length of the non-zero elements array (temp) */
    let x = temp.length;

    /* Move the non-zero elements from temp back to the original array (arr) */
    for (let i = 0; i < x; i++) {
        arr[i] = temp[i];
    }

    /* Fill the remaining positions in arr with zeros */
    for (let i = x; i < arr.length; i++) {
        arr[i] = 0;
    }

    /* Return the modified array with zeros moved to the end */
    return arr;
};
console.log(moveZerosToEnd([0, 1, 0, 3, 12])); /* Output: [ 1, 3, 12, 0, 0 ] */

/*
    Time Complexity = O(n) + O(x) + O(n - x) = O(n + x + n - x) = O(2n) ~ O(n)
    Space Complexity = O(x), x is length of the non-zero elements
*/




/*<------------------------------------- Using Two Pointer Technique ------------------------------------->*/

/*
    🧪 Initial Values:-

        arr = [0, 1, 0, 4, 3, 0, 12, 0]
        firstPointer = 0


    🔁 First Loop: Move all non-zero elements to the front

        | Step | i | arr[i]  |  Condition (arr[i] !== 0)  |            Action            | firstPointer |       Updated arr          |
        |------|---|---------|----------------------------|------------------------------|--------------|----------------------------|
        | 1    | 0 | 0       | false                      | skip                         | 0            | [0, 1, 0, 4, 3, 0, 12, 0]  |
        | 2    | 1 | 1       | true                       | arr[0] = 1; firstPointer++   | 1            | [1, 1, 0, 4, 3, 0, 12, 0]  |
        | 3    | 2 | 0       | false                      | skip                         | 1            | [1, 1, 0, 4, 3, 0, 12, 0]  |
        | 4    | 3 | 4       | true                       | arr[1] = 4; firstPointer++   | 2            | [1, 4, 0, 4, 3, 0, 12, 0]  |
        | 5    | 4 | 3       | true                       | arr[2] = 3; firstPointer++   | 3            | [1, 4, 3, 4, 3, 0, 12, 0]  |
        | 6    | 5 | 0       | false                      | skip                         | 3            | [1, 4, 3, 4, 3, 0, 12, 0]  |
        | 7    | 6 | 12      | true                       | arr[3] = 12; firstPointer++  | 4            | [1, 4, 3, 12, 3, 0, 12, 0] |
        | 8    | 7 | 0       | false                      | skip                         | 4            | [1, 4, 3, 12, 3, 0, 12, 0] |


    🔁 Second Loop: Fill remaining values with 0 from firstPointer onward

        | Step | i |   Action   |          Updated arr       |
        |------|---|------------|----------------------------|
        | 1    | 4 | arr[4] = 0 | [1, 4, 3, 12, 0, 0, 12, 0] |
        | 2    | 5 | arr[5] = 0 | [1, 4, 3, 12, 0, 0, 12, 0] |
        | 3    | 6 | arr[6] = 0 | [1, 4, 3, 12, 0, 0, 0, 0]  |
        | 4    | 7 | arr[7] = 0 | [1, 4, 3, 12, 0, 0, 0, 0]  |

    ✅ Final Output: [1, 4, 3, 12, 0, 0, 0, 0]

*/

const moveZeros = (arr) => {
    let firstPointer = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            arr[firstPointer] = arr[i];
            firstPointer++;
        }
    }

    for (let i = firstPointer; i < arr.length; i++) {
        arr[i] = 0;
    }

    return arr;
};
console.log(moveZeros([0])); // Output: 0
console.log(moveZeros([0, 1, 0, 3, 5, 0, 12, 0])); // Output: [1, 3, 5, 12, 0, 0, 0, 0]

/*
    🔸 Time Complexity = O(n), One loop to move non-zero, one loop to fill zeros
    🔸 Space Complexity = O(1), In-place operation; no extra space used
*/