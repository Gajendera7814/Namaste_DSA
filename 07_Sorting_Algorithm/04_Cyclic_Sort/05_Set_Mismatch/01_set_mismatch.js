/*
    Set Mismatch    Leetcode Problem - 645
    <----------->   <--------------------->

    You have a set of integers s, which originally contains all the numbers from 1 to n. Unfortunately, due to some error, 
    one of the numbers in s got duplicated to another number in the set, which results in repetition of one number and loss 
    of another number.

    You are given an integer array nums representing the data status of this set after the error.

    Find the number that occurs twice and the number that is missing and return them in the form of an array.


    Example 1:

        Input: nums = [1, 2, 2, 4],  Output: [2, 3]

    Example 2:

        Input: nums = [1, 1],  Output: [1, 2]
*/

/*
    Missing Number = (index + 1)

    Duplicate number = Wrong index
*/

/*
    In this question range given from 1 to n then blindly apply cyclic sort algorithm.
*/

/*
    ✅ Function: findErrorNums([1, 2, 2, 4])

    We expect output: [2, 3]
    Reason: 2 is duplicated, 3 is missing.

    🌀 Cyclic Sort Phase

        We want every number n to go at index n - 1.

        | Step | index | arr          |  arr[index] | correctIndex | Action                     |
        |------|-------|--------------|-------------|--------------|----------------------------|
        | 1    | 0     | [1, 2, 2, 4] | 1           | 0            | Already in correct place   |
        | 2    | 1     | [1, 2, 2, 4] | 2           | 1            | Already in correct place   |
        | 3    | 2     | [1, 2, 2, 4] | 2           | 1            | Duplicate → skip (no swap) |
        | 4    | 3     | [1, 2, 2, 4] | 4           | 3            | Already in correct place   |

        🔄 Result after cyclic sort: [1, 2, 2, 4]


    🔍 Second Loop (Identify Duplicate & Missing)

        | i |  arr[i] | Expected (i+1) |  Match? | Action         |
        |---|---------|----------------|---------|----------------|
        | 0 | 1       | 1              | ✅      | —              |
        | 1 | 2       | 2              | ✅      | —              |
        | 2 | 2       | 3              | ❌      | return [2, 3]  |

        ✅ Final Output: [2, 3]
*/

const findErrorNums = (arr) => {
    let index = 0;

    while (index < arr.length) {
        const correctIndex = arr[index] - 1;

        if (arr[index] !== arr[correctIndex]) {
            [arr[index], arr[correctIndex]] = [arr[correctIndex], arr[index]];
        } else {
            index++;
        }
    }

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== (i + 1)) {
            return [arr[i], i + 1];
        }
    }

    return [-1, -1];
};
console.log(findErrorNums([1, 1])); // Output: [1, 2]
console.log(findErrorNums([1, 2, 2, 4])); // Output: [2, 3]

/*
    ⏱️ Time Complexity: O(n)
    📦 Space Complexity: O(1)
*/