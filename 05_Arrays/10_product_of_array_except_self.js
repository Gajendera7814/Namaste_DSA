/*
    Product of Array Except Self   Leetcode Problem - 238
    <-------------------------->   <-------------------->

    Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements 
    of nums except nums[i].

    The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

    You must write an algorithm that runs in O(n) time and without using the division operation.

    Example 1:

        Input: nums = [1, 2, 3, 4]
        Output: [24, 12, 8, 6]

    Example 2:

        Input: nums = [-1, 1, 0, -3, 3]
        Output: [0, 0, 9, 0, 0]
*/

const productExceptSelf = (arr) => {
    const n = arr.length;
    const result = [];

    for (let i = 0; i < n; i++) {
        let product = 1;
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                product *= arr[j];
            }
        }
        result.push(product);
    }

    return result;
};
console.log(productExceptSelf([1, 2, 3, 4])); // Output: [24, 12, 8, 6]


/*
    Time Complexity: O(n²)
    Space Complexity: O(n) (due to the result array only)
*/