/*
    Two Sum II - Input Array Is Sorted    Leetcode Problem - 167
    <--------------------------------->   <--------------------->

    Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such 
    that they add up to a specific target number. Let these two numbers be numbers[index1] and numbers[index2] 
    where 1 <= index1 < index2 <= numbers.length.

    Return the indices of the two numbers, index1 and index2, added by one as an integer array [index1, index2] of length 2.

    The tests are generated such that there is exactly one solution. You may not use the same element twice.

    Your solution must use only constant extra space.


    Example 1:

        Input: numbers = [2, 7, 11, 15], target = 9, Output: [1, 2]
        Explanation: The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2].

    Example 2:

        Input: numbers = [2, 3, 4], target = 6, Output: [1, 3]
        Explanation: The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3. We return [1, 3].

    Example 3:

        Input: numbers = [-1, 0], target = -1,  Output: [1, 2]
        Explanation: The sum of -1 and 0 is -1. Therefore index1 = 1, index2 = 2. We return [1, 2].
*/

/*
    🔍 Problem: Find two indices i + 1 and j + 1 such that arr[i] + arr[j] === target.


    📘 Input:

        arr = [2, 7, 11, 15] (already sorted)
        target = 9


    🧠 Initial Pointers:

        i = 0 → points to 2
        j = 3 → points to 15


    🔁 Dry Run Table:

        | Step | i | j |  arr[i] |  arr[j] | sum | sum < target | sum > target | sum === target | Action           |
        |------|---|---|---------|---------|-----|--------------|--------------|----------------|------------------|
        | 1    | 0 | 3 | 2       | 15      | 17  | ❌           | ✅          | ❌             | j-- → j = 2      |
        | 2    | 0 | 2 | 2       | 11      | 13  | ❌           | ✅          | ❌             | j-- → j = 1      |
        | 3    | 0 | 1 | 2       | 7       | 9   | ❌           | ❌          | ✅             | ✅ Return [1, 2] |


    ✅ Final Output: [1, 2]  (Because arr[0] + arr[1] = 2 + 7 = 9)
*/

const twoSum = (arr, target) => {
    let i = 0;
    let j = arr.length - 1;

    while (i < j) {
        let sum = arr[i] + arr[j];

        if (sum < target) {
            i++;
        } else if (sum > target) {
            j--;
        } else {
            return [i + 1, j + 1];
        }
    }

    return [-1, -1];
};
console.log(twoSum([-1, 0], -1));       // Output: [1, 2]
console.log(twoSum([2, 3, 4], 6));      // Output: [1, 3]
console.log(twoSum([2, 7, 11, 15], 9)); // Output: [1, 2]


/*
    ⏱️ Time Complexity: O(n)

        - The function uses a two-pointer approach on a sorted array.
        - In the worst case, the loop runs once for every element — either i++ or j-- in each step.
        - So the loop runs at most n times, where n = arr.length.


    🧠 Space Complexity: O(1)

        - No additional data structures are used (no map, set, etc.).
        - Just a few pointers (i, j) and variables for sum.
*/