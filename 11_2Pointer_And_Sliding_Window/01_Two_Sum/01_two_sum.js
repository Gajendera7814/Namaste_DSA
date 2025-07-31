/*
    Two Sum    Leetcode Problem - 1
    <------>   <------------------->

    Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

    You may assume that each input would have exactly one solution, and you may not use the same element twice.

    You can return the answer in any order.


    Example 1:

        Input: nums = [2, 7, 11, 15], target = 9,  Output: [0, 1]

        Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

    Example 2:

        Input: nums = [3, 2, 4], target = 6, Output: [1, 2]

    Example 3:

        Input: nums = [3, 3], target = 6, Output: [0, 1]
*/

/*<-------------------------------------------- Brute Force Approach ---------------------------------------------->*/

const twoSum = (arr, target) => {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [i, j];
            }
        }
    }
    return [-1, -1];
};
console.log(twoSum([2, 6, 5, 8, 11], 14)); // Output: [1, 3]

/*
    Time Complexity: O(n2)
    Space Complexity: O(1)
*/





/*<------------------------------------------- using two-pointer Approach ------------------------------------------>*/

const twoSumUsingTwoPointer = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;

    arr.sort((a, b) => a - b);

    while (left < right) {
        const sum = arr[left] + arr[right];

        if (sum < target) {
            left++;
        } else if (sum > target) {
            right--;
        } else {
            return [left, right];
        }
    }
    return [-1, -1];
};
console.log(twoSumUsingTwoPointer([1, 3, 5, 7, 9], 12)); // Output: [1, 4]


/*
    ⏱️ Time Complexity:

        1. Sorting the array:

            - arr.sort((a, b) => a - b) takes O(n log n) time, where n is the size of the array.

        2. Two-pointer traversal:

            - The while (left < right) loop runs at most n times, as either left++ or right-- happens in each iteration.
            - So this part is O(n).

        ➡ Total Time Complexity: O(n log n) + O(n) = O(n log n)


    🧠 Space Complexity:

        - The sorting is done in-place (.sort() modifies the original array), so no extra space is used except for a constant amount.
        - No additional data structures are used (apart from a constant-size output array).

        ➡ Total Space Complexity: O(1) — Constant auxiliary space
*/





/*<--------------------------------------------------- using map --------------------------------------------------->*/

/*
    - Using map to store value in the form of key-value.

    - Use 2 Loop -

        1. For creating a map
        2. To check if pair is in map

    Index:  0  1  2   3
    Input: [2, 7, 11, 15],   target = 13,  Output: [0, 2]

    pairToFind = target - arr[i] -> Present in map then return [i, map[pairToFind]]

    map = {
        2: 0,
        7: 1,
        11: 2,
        15: 3
    }

*/

/*
    🧠 Goal: Find two indices i and j such that arr[i] + arr[j] = 13.

    🔁 Step 1: First Loop — Build Map

        | i |  arr[i] | map after insertion          |
        |---|---------|------------------------------|
        | 0 | 2       | { 2: 0 }                     |
        | 1 | 7       | { 2: 0, 7: 1 }               |
        | 2 | 11      | { 2: 0, 7: 1, 11: 2 }        |
        | 3 | 15      | { 2: 0, 7: 1, 11: 2, 15: 3 } |


    🔁 Step 2: Second Loop — Search for Complement

        | i | arr[i] | pairToFind = target - arr[i] | map.has(pairToFind)? | map[pairToFind] !== i? | Return    |
        |---|--------|------------------------------|----------------------|------------------------|-----------|
        | 0 | 2      | 11                           | ✅ Yes               | ✅ Yes (2 ≠ 0)        | [0, 2] ✅ |


    🎉 Found a pair in the first iteration! So the function returns [0, 2].


    ✅ Final Output: [0, 2]


    Because arr[0] + arr[2] = 2 + 11 = 13
*/

const twoSumUsingMap = (arr, target) => {
    let map = {};

    for (let i = 0; i < arr.length; i++) {
        map[arr[i]] = i; /* Store value → index */
    }

    for (let i = 0; i < arr.length; i++) {
        let pairToFind = target - arr[i];

        if (map[pairToFind] && map[pairToFind] !== i) { /* this condition map[pairToFind] !== i are used for avoding duplicate if value are present in an array */ 
            return [i, map[pairToFind]];
        }
    }
};
console.log(twoSumUsingMap([2, 7, 11, 15], 13));


/*
    ⏱️ Time Complexity:

        1. First loop:

            for (let i = 0; i < arr.length; i++) → Stores each element into the map → O(n)

        2. Second loop:

            Another pass through the array to find the complement → O(n)

        3. Lookup in map:

            map.hasOwnProperty() and map[pairToFind] are both O(1) operations.

    ➡ Total Time Complexity: O(n) + O(n) = O(n)


    🧠 Space Complexity:

        - map stores at most n key-value pairs (one for each array element).
        - So, space used is linear in terms of input size.

    ➡ Total Space Complexity: O(n)
*/