/*
    Max Consecutive Ones    Leetcode Problem - 485
    <------------------->   <--------------------->

    Given a binary array nums, return the maximum number of consecutive 1's in the array.

 
    Example 1:

        Input: nums = [1, 1, 0, 1, 1, 1, 0, 1, 1],  Output: 3
        
        Explanation: The first two digits or the last three digits are consecutive 1s. 
        The maximum number of consecutive 1s is 3.
    
    Example 2:

        Input: nums = [1, 0, 1, 1, 0, 1],  Output: 2
*/

/*
    arr: [1, 1, 0, 1, 1, 1, 0, 1, 1]

    🔢 Initial Values

        - currentCount = 0 → counts ongoing streak of 1s
        - maxCount = 0 → stores max streak of 1s found so far


    🔁 Loop Through the Array

        | i |  arr[i] | Condition      | Action                                            | currentCount | maxCount |
        |---|---------|----------------| --------------------------------------------------|--------------|----------|
        | 0 | 1       | 1 === 1 → ✅   | currentCount++ → currentCount = 1                 | 1            | 0        |
        | 1 | 1       | 1 === 1 → ✅   | currentCount++ → currentCount = 2                 | 2            | 0        |
        | 2 | 0       | 0 !== 1 → ❌   | maxCount = max(0, 2) → 2, then currentCount = 0   | 0            | 2        |
        | 3 | 1       | 1 === 1 → ✅   | currentCount++ → currentCount = 1                 | 1            | 2        |
        | 4 | 1       | ✅             | currentCount++ → currentCount = 2                 | 2            | 2        |
        | 5 | 1       | ✅             | currentCount++ → currentCount = 3                 | 3            | 2        |
        | 6 | 0       | ❌             | maxCount = max(2, 3) → 3, then currentCount = 0   | 0            | 3        |
        | 7 | 1       | ✅             | currentCount++ → currentCount = 1                 | 1            | 3        |
        | 8 | 1       | ✅             | currentCount++ → currentCount = 2                 | 2            | 3        |

    🧮 Final Check Outside the Loop: return Math.max(currentCount, maxCount);
    
        → Math.max(2, 3) → returns 3

    ✅ Final Output: 3
*/

const findMaxConsecutiveOnes = (arr) => {
    let currentCount = 0;
    let maxCount = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 1) {
            currentCount++;
        } else {
            maxCount = Math.max(maxCount, currentCount);
            currentCount = 0;
        }
    }
    return Math.max(currentCount, maxCount);
};
console.log(findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1, 0, 1, 1])); /* Output: 3 */

/*
    Time Complexity: O(n)
    Space Complexity: O(1)
*/