/*
    Find the Duplicate Number    Leetcode Problem - 287
    <------------------------>   <--------------------->

    Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive.

    There is only one repeated number in nums, return this repeated number.

    You must solve the problem without modifying the array nums and using only constant extra space.

    Example 1:

        Input: nums = [1, 3, 4, 2, 2],  Output: 2

    Example 2:

        Input: nums = [3, 1, 3, 4, 2],  Output: 3

    Example 3:

        Input: nums = [3, 3, 3, 3, 3],  Output: 3
*/

/*
    In this question range given from 1 to n then blindly apply cyclic sort algorithm.
*/


/*
    🎯 Goal: Find the duplicate number using cyclic sort logic.

    Input: arr = [1, 3, 4, 2, 2],  Expected Output: 2


    🔄 Dry Run Table (Step-by-Step)

    | Step | Index | arr[index] | Expected Value | correctIndex (arr[index]) | Swap? / Return               | Array State     |
    |------|-------|------------|----------------|---------------------------| -----------------------------|-----------------|
    | 1    | 0     | 1          | 1              | 1                         | ✅ swap                      | [3, 1, 4, 2, 2] |
    | 2    | 0     | 3          | 1              | 3                         | ✅ swap                      | [2, 1, 4, 3, 2] |
    | 3    | 0     | 2          | 1              | 2                         | ✅ swap                      | [4, 1, 2, 3, 2] |
    | 4    | 0     | 4          | 1              | 4                         | ✅ swap                      | [2, 1, 2, 3, 4] |
    | 5    | 0     | 2          | 1              | 2                         | ❌ No (duplicate) → return 2 |    -            |

    ✅ Output: 2

    Because arr[0] = 2 and arr[2] = 2 → duplicate found.


    📌 Summary: The function finds the first duplicate number during cyclic sorting by checking if a value already exists at 
       its "correct index." If it does, it returns that duplicate.
*/

const findDuplicate = (arr) => {
    let index = 0;

    while (index < arr.length) {
        if (arr[index] !== (index + 1)) {
            const correctIndex = arr[index];

            if (arr[index] !== arr[correctIndex]) {
                [arr[index], arr[correctIndex]] = [arr[correctIndex], arr[index]];
            } else {
                return arr[index];
            }
        } else {
            index++;
        }
    }

    return -1;
};
console.log(findDuplicate([1, 3, 4, 2, 2])); // Output: 2
console.log(findDuplicate([3, 1, 3, 4, 2])); // Output: 3
console.log(findDuplicate([3, 3, 3, 3, 3])); // Output: 3

/*
    ⏱️ Time Complexity: O(n)
    📦 Space Complexity: O(1)
*/