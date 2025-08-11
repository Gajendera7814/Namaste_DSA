/*
    Search in Rotated Sorted Array     Leetcode Problem - 33
    <----------------------------->    <-------------------->

    There is an integer array nums sorted in ascending order (with distinct values).

    Prior to being passed to your function, nums is possibly left rotated at an unknown index k (1 <= k < nums.length)
    such that the resulting array is [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed).
    For example, [0, 1, 2, 4, 5, 6, 7] might be left rotated by 3 indices and become [4, 5, 6, 7, 0, 1, 2].

    Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums,
    or -1 if it is not in nums.

    You must write an algorithm with O(log n) runtime complexity.


    Example 1:

        Input: nums = [4, 5, 6, 7, 0, 1, 2], target = 0
        Output: 4

    Example 2:

        Input: nums = [4, 5, 6, 7, 0, 1, 2], target = 3
        Output: -1

    Example 3:

        Input: nums = [1], target = 0
        Output: -1
*/

/*
    Steps :-

    - Initialize two pointers: l = 0 and r = nums.length - 1.
    
    - While l ≤ r:
    
        Compute mid: m = l + floor((r - l) / 2).
    
        If nums[m] === target, return m.

    - Check which side is sorted:
    
        If nums[l] ≤ nums[m], left side is sorted:

            If target ∈ [nums[l], nums[m]), move left: r = m - 1.

            Else, move right: l = m + 1.
    
        Else, right side is sorted:
    
            If target ∈ (nums[m], nums[r]], move right: l = m + 1.
        
            Else, move left: r = m - 1.
    
    - If not found, return -1
*/

/*
    🔁 Initial setup - 

        arr = [4, 5, 6, 7, 0, 1, 2]
        target = 0
        left = 0
        right = 6

    🔁 Iteration 1

        1. mid = 0 + Math.floor((6 - 0) / 2) = 3
        2. arr[mid] = 7
        3. target (0) !== arr[mid] (7) → continue
        4. Check left portion sorted:
            arr[left] = 4 ≤ arr[mid] = 7 ✅ left is sorted.
        5. Is target (0) in left portion?
            Check: target >= 4 && target < 7 → 0 >= 4 ❌ → No.
        6. Move to right half:
            left = mid + 1 = 4, right = 6

    🔁 Iteration 2

        1. mid = 4 + Math.floor((6 - 4) / 2) = 5
        2. arr[mid] = 1
        3. target (0) !== arr[mid] (1) → continue
        4. Check left portion sorted:
            arr[left] = 0 ≤ arr[mid] = 1 ✅ left is sorted.
        5. Is target (0) in left portion?
            Check: 0 >= 0 && 0 < 1 → ✅ true.
        6. Move to left half:
            right = mid - 1 = 4

    🔁 Iteration 3

        1. mid = 4 + Math.floor((4 - 4) / 2) = 4
        2. arr[mid] = 0
        3. target (0) === arr[mid] (0) ✅ → return 4

    🔸 Output: 4
*/

const search = (arr, target) => {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = left + Math.floor((right - left) / 2);
        if (target === arr[mid]) {
            return mid;
        }
        
        /* Check whether the left portion is sorted. */
        if (arr[left] <= arr[mid]) {
            if (target >= arr[left] && target < arr[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            /* Check whether the right portion is sorted. */
            if (target > arr[mid] && target <= arr[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return -1;
};
console.log(search([4, 5, 6, 7, 0, 1, 2], 0));

/*
    ⏱️ Time Complexity: O(log n),  where n = arr.length.

        - You are using a modified binary search.
        - At each iteration, you cut the search range in half.
        
    🧠 Space Complexity: O(1)

        - Only a few variables (left, right, mid) are stored.
        - No extra data structures are created.
*/