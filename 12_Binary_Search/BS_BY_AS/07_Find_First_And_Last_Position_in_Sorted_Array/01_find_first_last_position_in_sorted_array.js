/*
    Find First & Last Position in Sorted Array    Leetcode Problem - 34
    <---------------------------------------->    <-------------------->

    Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a 
    given target value.

    If target is not found in the array, return [-1, -1].

    You must write an algorithm with O(log n) runtime complexity.


    🔁 Example 1:

        Input: nums = [5, 7, 7, 8, 8, 10], target = 8
        Output: [3, 4]

    🔁 Example 2:

        Input: nums = [5, 7, 7, 8, 8, 10], target = 6
        Output: [-1, -1]

    🔁 Example 3:

        Input: nums = [], target = 0
        Output: [-1, -1]
*/


/*
    🎯 Dry Run
    <---------->

                     0  1  2  3  4  5  6  7  8  9  10 11
    🔍 Input: arr = [1, 1, 2, 2, 3, 3, 3, 3, 3, 4, 4, 5],  target = 3
                      s                                e

    🔁 First While Loop (Find First Occurrence)

        👉 Initial: start = 0, end = 11

        🔸 mid = 5, arr[5] = 3 ≥ target → end = 5

            🔸 start = 0, end = 5 → mid = 2, arr[2] = 2 < 3 → start = 3
            🔸 start = 3, end = 5 → mid = 4, arr[4] = 3 ≥ 3 → end = 4
            🔸 start = 3, end = 4 → mid = 3, arr[3] = 2 < 3 → start = 4
        
            👉 Now start = 4, arr[4] = 3 → ans[0] = 4

        ✅ First occurrence found at index 4

    
    🔁 Second While Loop (Find Last Occurrence)

        👉 Reset: start=0, end = 11

        🔸 mid = 6, arr[6] = 3 ≤ 3 → start = 6

            🔸 start = 6, end = 11 → mid = 9, arr[9] = 4 > 3 → end = 8
            🔸 start = 6, end = 8 → mid = 7, arr[7] = 3 ≤ 3 → start = 7
            🔸 start = 7, end = 8 → mid = 8, arr[8] = 3 ≤ 3 → start = 8

            👉 Now start = 8, arr[8] = 3 → ans[1] = 8

        ✅ Last occurrence found at index 8

    🎯 Final Output: [4, 8]
*/

const searchRange = (arr, target) => {
    let start = 0;
    let end = arr.length - 1;
    let ans = [-1, -1];

    /*<--- First Index Occurrence Search --->*/
    while (start < end) {
        let mid = start + Math.floor((end - start)/2);

        if (arr[mid] < target) {
            /* target must be on the right */
            start = mid + 1;
        } else {
            /* target is mid or left */
            end = mid;
        }
    }

    /* if arr[start] matches, record possible first occurrence */
    if (arr[start] === target) {
        ans[0] = start;
    }

    /* Reset for last occurrence search */
    start = 0;
    end = arr.length - 1;

    /*<--- Last Occurrence Search --->*/
    while (start < end) {
        let mid = start + Math.ceil((end - start)/2);

        if (arr[mid] > target) {
            /* target must be on the left */
            end = mid - 1;
        } else {
            /* target is mid or right */
            start = mid;
        }
    }

    /* if arr[start] matches, record possible last occurrence */
    if (arr[start] === target) {
        ans[1] = start;
    }

    return ans;
};
console.log(searchRange([], 0)); // Output: [-1, -1]
console.log(searchRange([5, 7, 7, 8, 8, 10], 6)); // Output: [-1, -1]
console.log(searchRange([5, 7, 7, 8, 8, 10], 8)); // Output: [3, 4]
console.log(searchRange([1, 1, 2, 2, 3, 3, 3, 3, 3, 4, 4, 5], 3)); // Output: [4, 8]

/*
    ⏱️ Time Complexity:

        🔸 Both the first occurrence and last occurrence searches are binary search–style loops.
        🔸 Each loop runs in O(log n) time, where n = arr.length.
        🔸 Since we run two binary searches, total time = O(log n) + O(log n) = 2O(log n) ~ O(log n)

        ✅ Time Complexity = O(log n)

    💾 Space Complexity:

        🔸 We only use:

            - A few variables (start, end, mid, ans) → constant space

        🔸 No extra data structures proportional to input size.

        ✅ Space Complexity = O(1)
*/