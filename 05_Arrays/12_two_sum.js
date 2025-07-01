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



/*<--------------------------------------- using Hashing Approach ------------------------------------------------->*/

/*

    Input nums = [2, 6, 5, 8, 11] and target = 14

    Step - 1 when currentIndex = 0

        - currentNumber = 2, complement = 14 - 2 = 12.
        - numIndicesMap does not contain 12, so we add 2 with index 0 to the map.
        - numIndicesMap = { 2: 0 }.
        
    Step - 2 when currentIndex = 1

        - currentNumber = 6, complement = 14 - 6 = 8.
        - numIndicesMap does not contain 8, so we add 6 with index 1 to the map.
        - numIndicesMap = { 2: 0, 6: 1 }.
        
    Step - 3 when currentIndex = 2

        - currentNumber = 5, complement = 14 - 5 = 9.
        - numIndicesMap does not contain 9, so we add 5 with index 2 to the map.
        - numIndicesMap = { 2: 0, 6: 1, 5: 2 }.
        
    Step - 4 when currentIndex = 3:

        - currentNumber = 8, complement = 14 - 8 = 6.
        - numIndicesMap contains 6, so we have found a valid pair: 8 at index 3 and 6 at index 1.
        - Return [3, 1].
*/

const twoSumUsingHashing = (arr, target) => {
    let hashMap = new Map();

    for (let i = 0; i < arr.length; i++) {
        let complement = target - arr[i];

        if (hashMap.has(complement)) {
            return [i, hashMap.get(complement)];
        }
        hashMap.set(arr[i], i);
    }
    return [-1, -1];
};
console.log(twoSumUsingHashing([2, 6, 5, 8, 11], 14)); // Output: [3, 1]

/*
    Time Complexity: O(n), 
    
    where n is the number of elements in the array. We loop through the array once and perform constant-time operations 

    Space Complexity: O(n), 
    
    since the set can store up to n elements in the worst case, where all elements in the array are unique.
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
    Time Complexity: O(nlogn) + O(n) = O(nlogn)
    Space Complexity: O(n)
*/
