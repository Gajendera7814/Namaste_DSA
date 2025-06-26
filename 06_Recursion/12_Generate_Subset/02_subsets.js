/*
    Subsets    Leetcode Problem - 78
    <------>   <------------------->

    Given an integer array nums of unique elements, return all possible subsets (the power set).

    The solution set must not contain duplicate subsets. Return the solution in any order.

    Example 1:

        Input: nums = [1, 2, 3]

        Output: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]

    Example 2:

        Input: nums = [0], Output: [[], [0]]
*/

const subsets = (arr, ans = [], result = []) => {
    if (arr.length === 0) {
        result.push([...ans]);
        return result;
    }

    /* Recursive case 1: include the first element of the array in the current subset. */
    subsets(arr.slice(1), [...ans, arr[0]], result);

    /* Recursive case 2: exclude the first element and move forward. */
    subsets(arr.slice(1), ans, result);

    return result;
};
console.log(subsets([1, 2, 3]));


/*
    🔍 Time Complexity

        - For each element, you have two choices: include or exclude → total of 2ⁿ subsets.
        - Each subset generation involves:

            A copy via [...ans] → takes O(k) time where k is the size of current ans, which in worst case is O(n).
        
        - So total time = O(n × 2ⁿ)

        ✅ Time Complexity = O(n × 2ⁿ)

    
    🔍 Space Complexity

        - Recursion depth: You go as deep as n in the call stack → O(n).
        - Result array: Stores 2ⁿ subsets.

            - Each subset can be up to n elements → O(n × 2ⁿ)

        - Intermediate arrays: Each recursive call creates a new array via [...ans].

        So, total space used for:

        Call stack: O(n)
        Result: O(n × 2ⁿ)

    ✅ Space Complexity = O(n × 2ⁿ)
*/