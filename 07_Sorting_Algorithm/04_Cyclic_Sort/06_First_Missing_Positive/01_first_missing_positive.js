/*
    First Missing Positive     Leetcode Problem - 41
    <--------------------->    <-------------------->

    Given an unsorted integer array nums. Return the smallest positive integer that is not present in nums.

    You must implement an algorithm that runs in O(n) time and uses O(1) auxiliary space.

    Example 1:

        Input: nums = [1, 2, 0],  Output: 3
        Explanation: The numbers in the range [1, 2] are all in the array.

    Example 2:

        Input: nums = [3, 4, -1, 1],  Output: 2
        Explanation: 1 is in the array but 2 is missing.

    Example 3:

        Input: nums = [7, 8, 9, 11, 12],  Output: 1
        Explanation: The smallest positive integer 1 is missing.
*/

/*
    Note -

    1. Ignore -ve because +ve numbers are asked
    2. Start checking from 1.
    3. Igrone all elements that are -ve and > n.
*/

/*
    🔧 Goal:

        - Place each number x (if 1 <= x <= n) at index x - 1.
        - Then scan for the first position where arr[i] !== i + 1.

        Input: [3, 4, -1, 1]
        Length n = 4


    🔁 Cyclic Sort Phase Table

        | Step | index | arr           | arr[index]  | correctIndex | Swap? Condition Passed? | Action                    |
        |------|-------|---------------|-------------|--------------|-------------------------|---------------------------|
        | 1    | 0     | [3, 4, -1, 1] | 3           | 2            | ✅ Yes (3 > 0 && ≤ 4)   | swap arr[0] with arr[2]   |
        | 2    | 0     | [-1, 4, 3, 1] | -1          | —            | ❌ No (arr[index] <= 0) | index++                   |
        | 3    | 1     | [-1, 4, 3, 1] | 4           | 3            | ✅ Yes                  | swap arr[1] with arr[3]   |
        | 4    | 1     | [-1, 1, 3, 4] | 1           | 0            | ✅ Yes                  | swap arr[1] with arr[0]   |
        | 5    | 1     | [1, -1, 3, 4] | -1          | —            | ❌ No                   | index++                   |
        | 6    | 2     | [1, -1, 3, 4] | 3           | 2            | ❌ No (already correct) | index++                   |
        | 7    | 3     | [1, -1, 3, 4] | 4           | 3            | ❌ No (already correct) | index++                   |

        ✅ Array after sort phase: [1, -1, 3, 4]


    🔍 Search for First Missing Positive

        | i | arr[i]  | Expected (i + 1) | Match? | Action   |
        |---|---------|------------------|--------|----------|
        | 0 | 1       | 1                | ✅     | continue |
        | 1 | -1      | 2                | ❌     | return 2 |


        ✅ Final Output: 2

    The first missing positive integer is 2.
*/

const firstMissingPositive = (arr) => {
    let index = 0;
    let n = arr.length;

    while (index < n) {
        const correctIndex = arr[index] - 1;

        if ( arr[index] > 0 && arr[index] <= n && arr[index] !== arr[correctIndex]) {
            [arr[index], arr[correctIndex]] = [arr[correctIndex], arr[index]];
        } else {
            index++;
        }
    }

    /* Search for first missing number */
    for (let i = 0; i < n; i++) {
        if (arr[i] !== (i + 1)) {
            return i + 1;
        }
    }

    return n + 1;
};
console.log(firstMissingPositive([1, 2, 0])); // Output: 3
console.log(firstMissingPositive([3, 4, -1, 1])); // Output: 2
console.log(firstMissingPositive([7, 8, 9, 11, 12])); // Output: 1


/*
    ⏱️ Time Complexity: O(n)
    📦 Space Complexity: O(1)
*/