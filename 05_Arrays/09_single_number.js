/*
    Single Number    Leetcode Problem - 136
    <----------->    <-------------------->

    Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.

    You must implement a solution with a linear runtime complexity and use only constant extra space.

    Example 1:

        Input: nums = [2, 2, 1],  Output: 1

    Example 2:

        Input: nums = [4, 1, 2, 1, 2],  Output: 4

    Example 3:

        Input: nums = [1],  Output: 1
*/

const singleNumber = (arr) => {
    let hash = {};

    for (let  i = 0; i < arr.length; i++) {
        hash[arr[i]] = (hash[arr[i]] || 0) + 1;
    }

    for (let key in hash) {
        if (hash[key] === 1) {
            return Number(key);
        }
    }

    return hash;
};
console.log(singleNumber([1])); // Output: 1
console.log(singleNumber([2, 2, 1])); // Output: 1
console.log(singleNumber([4, 1, 2, 1, 2])); // Output: 4


/*
    🔸 Time Complexity: O(n) + O(n) = O(n), loop runs n times, each iteration does a constant time operation.
    🔸 Space Complexity: O(n), hash object stores a count for each unique element.
*/





/*<------------------------------------------------------------------------------------------------------------->

    ✅ Bitwise XOR Logic

    - XOR of a number with itself is 0: a ^ a = 0
    - XOR of a number with 0 is the number itself: a ^ 0 = a
    - XOR is commutative and associative, so the order doesn't matter.
    - So, XOR-ing all numbers in the array will cancel out the duplicates, leaving only the single number.
*/

const singleNumberXOR = (arr) => {
    let result = 0;
    for (let i = 0; i < arr.length; i++) {
        result ^= arr[i];
    }
    return result;
};

console.log(singleNumberXOR([1])); // Output: 1
console.log(singleNumberXOR([2, 2, 1])); // Output: 1
console.log(singleNumberXOR([4, 1, 2, 1, 2])); // Output: 4

/*
    🔸 Time Complexity: O(n) – One pass through the array.
    🔸 Space Complexity: O(1) – Only one variable (result) is used.
*/

