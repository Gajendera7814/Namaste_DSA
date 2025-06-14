/*
    Remove Duplicates from Sorted Array    Leetcode Problem - 26
    <---------------------------------->   <-------------------->

    Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears 
    only once. The relative order of the elements should be kept the same. Then return the number of unique elements in nums.

    Example 1:

        Input: nums = [1, 1, 2],  Output: 2,   nums = [1, 2, _]

        Explanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.
        It does not matter what you leave beyond the returned k.

    Example 2:

        Input: nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4],  Output: 5,   nums = [0, 1, 2, 3, 4, _, _, _, _, _]

        Explanation: Your function should return k = 5, with the first five elements of nums being 0, 1, 2, 3, and 4 respectively.
        It does not matter what you leave beyond the returned k.
*/

/*
    Understanding the Problem Statement
    <---------------------------------->

    Integer Array: The array may contain both negative and positive integers.

    Sorted in Non-Decreasing Order: 

        - This means the array elements are arranged such that each element is not smaller than the previous one. 
          Duplicate values may be present.
    
        Example: [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]

    In-Place: 
        
        - The operation must be done without using extra space for another array; modifications should be made 
          directly in the original array.
*/


/*
    How to Approach This Problem:

        We use the two-pointer technique:

        - The first pointer traverses the array to identify unique elements.
        - The second pointer keeps track of the position where each unique element should be placed within the array.
*/

/*
    Initial Values:

    Index  0  1  2  3  4  5  6  7  8  9
    arr = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4], firstPointer = 0

    🔁 Loop Starts: secondPointer = 0

        Compare arr[0] = 0 with arr[0] = 0
        Not greater → do nothing

        secondPointer++;

    🔁 secondPointer = 1

        Compare arr[1] = 0 with arr[0] = 0
        Not greater → do nothing

        secondPointer++;

    🔁 secondPointer = 2

        Compare arr[2] = 1 with arr[0] = 0

        Yes! 1 > 0 the firstPointer++; (0 to 1)

        ➡️ firstPointer = 1
        ➡️ arr[1] = 1
        🔄 arr = [0, 1, 1, 1, 1, 2, 2, 3, 3, 4]

        secondPointer++;

    🔁 secondPointer = 3

        Compare arr[3] = 1 with arr[1] = 1
        Not greater → do nothing

        secondPointer++;

    🔁 secondPointer = 4

        Compare arr[4] = 1 with arr[1] = 1
        Not greater → do nothing

        secondPointer++;

    🔁 secondPointer = 5

        Compare arr[5] = 2 with arr[1] = 1

        Yes! 2 > 1 then firstPointer++ (1 to 2)

        ➡️ firstPointer = 2
        ➡️ arr[2] = 2
        🔄 arr = [0, 1, 2, 1, 1, 2, 2, 3, 3, 4]

        secondPointer++;

    🔁 secondPointer = 6

        Compare arr[6] = 2 with arr[2] = 2
        Not greater → do nothing

        secondPointer++;

    🔁 secondPointer = 7

        Compare arr[7] = 3 with arr[2] = 2

        Yes! 3 > 2 then firstPointer++ (2 to 3)

        ➡️ firstPointer = 3
        ➡️ arr[3] = 3
        🔄 arr = [0, 1, 2, 3, 1, 2, 2, 3, 3, 4]

        secondPointer++;

    🔁 secondPointer = 8

        Compare arr[8] = 3 with arr[3] = 3  
        Not greater → do nothing

        secondPointer++;

    🔁 secondPointer = 9

        Compare arr[9] = 4 with arr[3] = 3

        Yes! 4 > 3 then firstPointer++ (3 to 4)

        ➡️ firstPointer = 4
        ➡️ arr[4] = 4
        🔄 arr = [0, 1, 2, 3, 4, 2, 2, 3, 3, 4]


    ✅ Final Result:

        firstPointer = 4
        Return firstPointer + 1 = 5
        Array becomes: [0, 1, 2, 3, 4, ..., ..., ..., ..., ...]
        (Only the first 5 elements are now unique.)
*/

const removeDuplicates = (arr) => {
    let firstPointer = 0;

    for (let secondPointer = 0; secondPointer < arr.length; secondPointer++) {
        if (arr[secondPointer] > arr[firstPointer]) {
            firstPointer++;
            arr[firstPointer] = arr[secondPointer];
        }
    }

    const updatedArray = arr.slice(0, firstPointer + 1);
    console.log("Updated array:", updatedArray);

    return firstPointer + 1;
};
console.log(removeDuplicates([1, 1, 2]));
console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));

/*
    🔸 Time Complexity = O(n), loop runs once for each element in the array.
    🔸 Space Complexity = O(1), No extra array or significant data structures are used.
*/