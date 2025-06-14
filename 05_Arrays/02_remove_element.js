/*
    Remove Element    Leetcode Problem - 27
    <------------->   <-------------------->

    Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. The order of the elements may 
    be changed. Then return the number of elements in nums which are not equal to val.


    Example 1:

        Input: nums = [3, 2, 2, 3],  val = 3 (Remove all 3 value from nums),  Output: 2, nums = [2, 2, _, _]

        Explanation: Your function should return k = 2, with the first two elements of nums being 2.
        It does not matter what you leave beyond the returned k (hence they are underscores).
    
    Example 2:

        Input: nums = [0, 1, 2, 2, 3, 0, 4, 2],  val = 2 (Remove all 2 value from nums),  Output: 5, nums = [0, 1, 4, 0, 3, _, _, _]

        Explanation: Your function should return k = 5, with the first five elements of nums containing 0, 0, 1, 3, and 4.
        
        Note that the five elements can be returned in any order.
        It does not matter what you leave beyond the returned k (hence they are underscores).
*/

/* Using Two Pointer Technique */

/*

    Logic:

        - Remove all occurrences of val in-place
        - Return new length of the array after removal
        - Extra values at the end don’t matter


    🧪 Example 1: 

        Initial: arr = [3, 2, 2, 3], val = 3, firstPointer = 0

        | secondPointer | arr[secondPointer]  | Condition (!== 3) | Action                        | arr           | firstPointer |
        |---------------|---------------------|-------------------|-------------------------------|---------------|--------------|
        | 0             | 3                   | ❌ No             | Skip                          | [3, 2, 2, 3]  | 0            |
        | 1             | 2                   | ✅ Yes            | arr[0] = 2, firstPointer++    | [2, 2, 2, 3]  | 1            |
        | 2             | 2                   | ✅ Yes            | arr[1] = 2, firstPointer++    | [2, 2, 2, 3]  | 2            |
        | 3             | 3                   | ❌ No             | Skip                          | [2, 2, 2, 3]  | 2            |

        ✅ Final Result: Return: 2
        Modified Array: [2, 2, _, _]


    🧪 Example 2:

        Initial: arr = [0, 1, 2, 2, 3, 0, 4, 2], val = 2, firstPointer = 0

        | secondPointer | arr[secondPointer]  |  Condition (!== 2)   |             Action          |            arr            | firstPointer |
        |---------------|---------------------|----------------------|-----------------------------|---------------------------|--------------|
        | 0             | 0                   | ✅ Yes               | arr[0] = 0, firstPointer++  | [0, 1, 2, 2, 3, 0, 4, 2]  | 1            |
        | 1             | 1                   | ✅ Yes               | arr[1] = 1, firstPointer++  | [0, 1, 2, 2, 3, 0, 4, 2]  | 2            |
        | 2             | 2                   | ❌ No                | Skip                        | [0, 1, 2, 2, 3, 0, 4, 2]  | 2            |
        | 3             | 2                   | ❌ No                | Skip                        | [0, 1, 2, 2, 3, 0, 4, 2]  | 2            |
        | 4             | 3                   | ✅ Yes               | arr[2] = 3, firstPointer++  | [0, 1, 3, 2, 3, 0, 4, 2]  | 3            |
        | 5             | 0                   | ✅ Yes               | arr[3] = 0, firstPointer++  | [0, 1, 3, 0, 3, 0, 4, 2]  | 4            |
        | 6             | 4                   | ✅ Yes               | arr[4] = 4, firstPointer++  | [0, 1, 3, 0, 4, 0, 4, 2]  | 5            |
        | 7             | 2                   | ❌ No                | Skip                        | [0, 1, 3, 0, 4, 0, 4, 2]  | 5            |

        ✅ Final Result: Return: 5
        Modified Array: [0, 1, 3, 0, 4, _, _, _]
*/

const removeElement = (arr, val) => {
    let firstPointer = 0;

    for (let secondPointer = 0; secondPointer < arr.length; secondPointer++) {
        if (arr[secondPointer] !== val) {
            arr[firstPointer] = arr[secondPointer];
            firstPointer++;
        }
    }
    return firstPointer;
};
console.log(removeElement([3, 2, 2, 3], 3));
console.log(removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2));

/*
    🔸 Time Complexity = O(n), loop runs once over the entire array.
    🔸 Space Complexity = O(1), No additional space is used (modifies the original array).
*/