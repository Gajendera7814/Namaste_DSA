/*
    Find Minimum in Rotated Sorted Array      Leetcode Problem - 153
    <----------------------------------->     <--------------------->

    Suppose an array of length n sorted in ascending order is rotated between 1 and n times. 

    👉 For example, the array nums = [0, 1, 2, 4, 5, 6, 7] might become:

        🔸 [4, 5, 6, 7, 0, 1, 2] if it was rotated 4 times.
        🔸 [0, 1, 2, 4, 5, 6, 7] if it was rotated 7 times.

    - Notice that rotating an array [a[0], a[1], a[2], ..., a[n-1]] 1 time results in the array [a[n-1], a[0], a[1], a[2], ..., a[n-2]].

    - Given the sorted rotated array nums of unique elements, return the minimum element of this array.

    - You must write an algorithm that runs in O(log n) time.


    🔁 Example 1:

        Input: nums = [3, 4, 5, 1, 2],  Output: 1
        Explanation: The original array was [1, 2, 3, 4, 5] rotated 3 times.

    🔁 Example 2:

        Input: nums = [4, 5, 6, 7, 0, 1, 2],  Output: 0
        Explanation: The original array was [0, 1, 2, 4, 5, 6, 7] and it was rotated 4 times.

    🔁 Example 3:

        Input: nums = [11, 13, 15, 17],  Output: 11
        Explanation: The original array was [11, 13, 15, 17] and it was rotated 4 times. 
*/

/*
    ✅ Input: [4, 5, 6, 7, 8, 0, 1, 2, 3]

        🔸 Initial: start = 0, end = 8

    🔁 Iteration 1:

        🔸 Check if subarray is sorted → arr[0] = 4, arr[8] = 3 → ❌ not sorted
        🔸 mid = 0 + Math.floor((8 - 0)/2) = 4
        🔸 arr[mid] = arr[4] = 8
        🔸 Check if inflection: arr[mid] < arr[mid - 1] → 8 < 7 ❌
        🔸 Check sorted half: arr[start] = 4, arr[mid] = 8 → left half [4,5,6,7,8] is sorted
            → So move to right half: start = mid + 1 = 5

    🔁 Iteration 2:

        🔸 Now: start = 5, end = 8
        🔸 Check if subarray is sorted → arr[5] = 0, arr[8] = 3 → ✅ sorted
        
        👉 Return arr[start] = 0

    ✅ Final Answer: 0
*/

/*
    🎯 Steps Followed
    <----------------->

    🔸 Initialize l = 0 and r = a.length - 1.

    🔸 While l ≤ r:
        
        🔸 If a[l] ≤ a[r] → subarray is sorted → return a[l].

        👉 Find middle: m = l + floor((r - l) / 2)
    
        🔸 If a[m] < a[m - 1] → pivot found → return a[m]
        🔸 If a[l] > a[m] → rotation point is left → r = m - 1
        🔸 Else → rotation point is right → l = m + 1
*/

const findMin = (arr) => {
    let start = 0;
    let end = arr.length - 1;

    while (start <= end) {
        /* Case 1: If the current subarray is already sorted, then the minimum element will be at 'start'. */
        if (arr[start] <= arr[end]) {
            return arr[start];
        }

        let mid = start + Math.floor((end - start)/2);

        /* Case 2: Check if mid itself is the inflection point i.e. the smallest element in the rotated array. */
        if (arr[mid] < arr[mid - 1]) {
            return arr[mid];
        }

        /* Case 3: Decide which half to search, If left half is not sorted, the inflection point lies in left half. */
        if (arr[start] > arr[mid]) {
            end = mid - 1;
        } else {
            /* Otherwise, it lies in the right half. */
            start = mid + 1;
        }
    }
};
console.log(findMin([3, 4, 5, 1, 2]));             // Output: 1
console.log(findMin([11, 13, 15, 17]));            // Output: 11
console.log(findMin([4, 5, 6, 7, 0, 1, 2]));       // Output: 0
console.log(findMin([4, 5, 6, 7, 8, 0, 1, 2, 3])); // Output: 0

/*
    ⏱️ Time Complexity:

        🔸 The function uses a binary search approach.
        🔸 At each step, it halves the search space (start to end).
        🔸 Maximum iterations = O(log n) where n = arr.length.

        ✅ Time Complexity = O(log n)


    💾 Space Complexity:

        🔸 It only uses a few variables (start, end, mid).
        🔸 No extra data structures are created.

        ✅ Space Complexity = O(1)
*/