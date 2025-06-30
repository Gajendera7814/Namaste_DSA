/*
    Find All Numbers Disappeared in an Array    Leetcode Problem - 448
    <--------------------------------------->   <--------------------->

    Given an array nums of n integers where nums[i] is in the range [1, n], return an array of all the integers in the 
    range [1, n] that do not appear in nums.

    Example 1:

        Input: nums = [4, 3, 2, 7, 8, 2, 3, 1],  Output: [5, 6]
    
    Example 2:

        Input: nums = [1, 1],  Output: [2]
*/

/*
    In this question range given from 0 to n then blindly apply cyclic sort algorithm.
*/


/*
    🎯 Goal of the function:

    Find all numbers between 1 and n (where n = arr.length) that are missing from the array.

    
    📥 Input: arr = [4, 3, 2, 7, 8, 2, 3, 1], n = 8

    
    🔄 Phase 1: Cyclic Sort Logic

        We want to place 1 at index 0, 2 at index 1, ..., 8 at index 7.

        We'll walk through this in a dry run table:

        | Step | Index |  arr[index] | correctIndex |  Swap?            | Array State              |
        |------|-------|-------------|--------------|-------------------|--------------------------|
        | 1    | 0     | 4           | 3            | ✅ Yes            | [7, 3, 2, 4, 8, 2, 3, 1] |
        | 2    | 0     | 7           | 6            | ✅ Yes            | [3, 3, 2, 4, 8, 2, 7, 1] |
        | 3    | 0     | 3           | 2            | ✅ Yes            | [2, 3, 3, 4, 8, 2, 7, 1] |
        | 4    | 0     | 2           | 1            | ✅ Yes            | [3, 2, 3, 4, 8, 2, 7, 1] |
        | 5    | 0     | 3           | 2            | ❌ No (duplicate) | skip index++             |
        | 6    | 1     | 2           | 1            | ❌ No             | skip index++             |
        | 7    | 2     | 3           | 2            | ❌ No             | skip index++             |
        | 8    | 3     | 4           | 3            | ❌ No             | skip index++             |
        | 9    | 4     | 8           | 7            | ✅ Yes            | [3, 2, 3, 4, 1, 2, 7, 8] |
        | 10   | 4     | 1           | 0            | ✅ Yes            | [1, 2, 3, 4, 3, 2, 7, 8] |
        | 11   | 4     | 3           | 2            | ❌ No (duplicate) | skip index++             |
        | 12   | 5     | 2           | 1            | ❌ No             | skip index++             |
        | 13   | 6     | 7           | 6            | ❌ No             | skip index++             |
        | 14   | 7     | 8           | 7            | ❌ No             | skip index++             |

        
        ✅ Final Array after sort: [1, 2, 3, 4, 3, 2, 7, 8]

    
    🔍 Phase 2: Collect Missing Numbers

        Loop through and collect indices where arr[i] !== i + 1

        | i |  arr[i] | Expected |  Match? | Add to Result |
        |---|---------|----------|---------|-------------- |
        | 0 | 1       | 1        | ✅      |               |
        | 1 | 2       | 2        | ✅      |               |
        | 2 | 3       | 3        | ✅      |               |
        | 3 | 4       | 4        | ✅      |               |
        | 4 | 3       | 5        | ❌      | ✅ 5         |
        | 5 | 2       | 6        | ❌      | ✅ 6         |
        | 6 | 7       | 7        | ✅      |               |
        | 7 | 8       | 8        | ✅      |               |

        ✅ Output: [5, 6]
*/

const findDisappearedNumbers = (arr) => {
    let index = 0;

    while (index < arr.length) {
        const correctIndex = arr[index] - 1;

        if (arr[index] !== arr[correctIndex]) {
            [arr[index], arr[correctIndex]] = [arr[correctIndex], arr[index]];
        } else {
            index++;
        }
    }

    let ans = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== (i + 1)) {
            ans.push(i + 1);
        }
    }

    return ans;
};
console.log(findDisappearedNumbers([4, 3, 2, 7, 8, 2, 3, 1]));

/*
    ⏱️ Time Complexity

        Phase 1: Cyclic Sort (while loop)

            - The loop iterates at most n times, where n = arr.length.
            - Each element is swapped at most once to its correct position.
            - So although there’s a potential nested access (arr[arr[index] - 1]), no element is moved more than once.

            ✅ This part runs in O(n) time.


        Phase 2: Linear Scan (for loop)

            - A single loop through the array to collect mismatched positions → O(n).

            ✅ Total Time Complexity = O(n)


    📦 Space Complexity: O(k), (where k ≤ n)

        - The algorithm modifies the input array in-place.
        - It only uses:

            - A few variables (index, correctIndex)
            - An output array ans which holds missing numbers
            - The number of missing elements can be at most n, so:

            ✅ Auxiliary Space = O(1)
            ✅ Output Space = O(k) where k is the number of missing numbers.
*/