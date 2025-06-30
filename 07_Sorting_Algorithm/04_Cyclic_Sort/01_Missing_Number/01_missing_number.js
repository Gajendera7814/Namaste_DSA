/*
    Missing Number     Leetcode Problem - 268
    <------------>     <--------------------->

    Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing 
    from the array.

    Example 1:

        Input: nums = [3, 0, 1],  Output: 2

        Explanation: n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number in the range 
        since it does not appear in nums.

    Example 2:

        Input: nums = [0, 1],  Output: 2

        Explanation: n = 2 since there are 2 numbers, so all numbers are in the range [0,2]. 2 is the missing number in the range 
        since it does not appear in nums.

    Example 3:

        Input: nums = [9, 6, 4, 2, 3, 5, 7, 0, 1],  Output: 8

        Explanation: n = 9 since there are 9 numbers, so all numbers are in the range [0,9]. 8 is the missing number in the range
        since it does not appear in nums.
*/

/*
    In this question range given from 0 to n then blindly apply cyclic sort algorithm.
*/

/*
    🔄 Phase 1: Cyclic Sort Loop

        | Step | Index |  arr[index]  |  correctIndex  | Action Taken               | Array State                 |
        |------|-------|--------------|----------------|----------------------------|-----------------------------|
        | 1    | 0     | 9            | -              | Skip (9 ≥ n)               | [9, 6, 4, 2, 3, 5, 7, 0, 1] |
        | 2    | 1     | 6            | 6              | Swap arr[1] and arr[6]     | [9, 7, 4, 2, 3, 5, 6, 0, 1] |
        | 3    | 1     | 7            | 7              | Swap arr[1] and arr[7]     | [9, 0, 4, 2, 3, 5, 6, 7, 1] |
        | 4    | 1     | 0            | 0              | Swap arr[1] and arr[0]     | [0, 9, 4, 2, 3, 5, 6, 7, 1] |
        | 5    | 1     | 9            | -              | Skip (9 ≥ n)               | [0, 9, 4, 2, 3, 5, 6, 7, 1] |
        | 6    | 2     | 4            | 4              | Swap arr[2] and arr[4]     | [0, 9, 3, 2, 4, 5, 6, 7, 1] |
        | 7    | 2     | 3            | 3              | Swap arr[2] and arr[3]     | [0, 9, 2, 3, 4, 5, 6, 7, 1] |
        | 8    | 2     | 2            | 2              | No swap → move to next     | [0, 9, 2, 3, 4, 5, 6, 7, 1] |
        | 9    | 3–6   | 3 to 6       | i = value      | All correct → move forward | [0, 9, 2, 3, 4, 5, 6, 7, 1] |
        | 10   | 7     | 7            | 7              | Correct → move forward     | [0, 9, 2, 3, 4, 5, 6, 7, 1] |
        | 11   | 8     | 1            | 1              | Swap arr[8] and arr[1]     | [0, 1, 2, 3, 4, 5, 6, 7, 9] |


        ✅ Final Sorted Array: [0, 1, 2, 3, 4, 5, 6, 7, 9]

    
    🔍 Phase 2: Missing Number Detection

        | i |  arr[i] | Match?    |
        |---|---------|-----------|
        | 0 | 0       | ✅ Yes    |
        | 1 | 1       | ✅ Yes    |
        | 2 | 2       | ✅ Yes    |
        | 3 | 3       | ✅ Yes    |
        | 4 | 4       | ✅ Yes    |
        | 5 | 5       | ✅ Yes    |
        | 6 | 6       | ✅ Yes    |
        | 7 | 7       | ✅ Yes    |
        | 8 | 9       | ❌ No     |

        🔚 So, first missing number = 8
*/

const missingNumber = (arr) => {
    let index = 0;
    let n = arr.length;

    while (index < n) {
        const correctIndex = arr[index];

        if (arr[index] < n && arr[index] !== arr[correctIndex]) {
            [arr[index], arr[correctIndex]] = [arr[correctIndex], arr[index]];
        } else {
            index++;
        }
    }

    /* Search for first missing number */
    for (let i = 0; i < n; i++) {
        if (arr[i] !== i) {
            return i;
        }
    }

    /* When n is not available in an array */
    return n;
};
console.log(missingNumber([0, 1])); // Output: 2
console.log(missingNumber([3, 0, 1])); // Output: 2
console.log(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1])); // Output: 8

/*
    ⏱ Time Complexity

        Phase 1: Cyclic Sort (while loop)

            - Each element is swapped at most once to its correct position.
            - So even though there's a nested access (arr[arr[index]]), it still runs in O(n) time overall, because:

                1. In the worst case, each element is swapped once, giving O(n) swaps.
                2. Every iteration either swaps or moves index forward → total iterations: O(n)

        Phase 2: Linear Scan (for loop)

            - A single pass over n elements → O(n)

    ✅ Total Time Complexity: O(n)

    
    📦 Space Complexity: O(1)

        - The algorithm operates in-place.
        - No extra data structures used except a few variables → O(1) space
*/