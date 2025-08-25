/*
    Find Peak Element      Leetcode Problem - 162
    <--------------->      <--------------------->

    A peak element is an element that is strictly greater than its neighbors.

    Given a 0-indexed integer array nums, find a peak element, and return its index. If the array contains multiple 
    peaks, return the index to any of the peaks.

    You may imagine that nums[-1] = nums[n] = -∞. In other words, an element is always considered to be strictly greater
    than a neighbor that is outside the array.

    You must write an algorithm that runs in O(log n) time.

 
    Example 1:

        Input: nums = [1, 2, 3, 1],  Output: 2
        Explanation: 3 is a peak element and your function should return the index number 2.

    Example 2:

        Input: nums = [1, 2, 1, 3, 5, 6, 4],  Output: 5
        Explanation: Your function can return either index number 1 where the peak element is 2, or index number 5
        where the peak element is 6.
*/

/*
    🎯 Steps Followed
    <----------------->

    🔸 Initialize l = 0 and r = arr.length - 1.

    🔸 While l < r:
        
        👉 Find middle: m = l + floor((r - l) / 2)
    
        🔸 If arr[m] < arr[m + 1] → we are in ascending slope → shift l = m + 1
        🔸 Else → we are in descending slope or peak → move r = m
    
        👉 Loop ends when l == r, that’s the index of a peak.
*/

/*
    🔍 Input: [1, 2, 1, 3, 5, 6, 4]
    
    🎯 Initial values:

        arr = [1, 2, 1, 3, 5, 6, 4]
        start = 0
        end = 6  (last index)


    🔁 First iteration:

        mid = 0 + Math.floor((6 - 0)/2) = 3
        arr[mid] = arr[3] = 3
        arr[mid + 1] = arr[4] = 5

        🔸 Condition: 3 < 5 ✅

            So, start = mid + 1 = 4

        👉 Now → start = 4, end = 6


    🔁 Second iteration:

        mid = 4 + Math.floor((6 - 4)/2) = 5
        arr[mid] = arr[5] = 6
        arr[mid + 1] = arr[6] = 4
        
        🔸 Condition: 6 < 4 ❌

            So, end = mid = 5

        👉 Now → start = 4, end = 5


    🔁 Third iteration:

        mid = 4 + Math.floor((5 - 4)/2) = 4
        arr[mid] = arr[4] = 5
        arr[mid + 1] = arr[5] = 6
        
        🔸 Condition: 5 < 6 ✅

            So, start = mid + 1 = 5

        👉 Now → start = 5, end = 5


    Loop ends:

        🔸 Because start < end ❌ (5 == 5).

        🔸 Return → start = 5

    ✅ Final Output: The function returns index 5, and indeed arr[5] = 6 is a peak element.
*/

const findPeakElement = (arr) => {
    let start = 0;
    let end = arr.length - 1;

    while (start < end) {
        let mid = start + Math.floor((end - start)/2);

        if (arr[mid] < arr[mid + 1]) {
            start = mid + 1;
        } else {
            end = mid;
        }
    }

    return start;
};
console.log(findPeakElement([1, 2, 3, 1]));          // Output: 2
console.log(findPeakElement([1, 2, 1, 3, 5, 6, 4])); // Output: 5

/*
    ⏱️ Time Complexity:

        - Each iteration cuts the search space in half (binary search style).
        - At most, it will take O(log n) iterations where n = arr.length.
        - Inside the loop, operations are constant time (mid calculation, comparisons, assignments).

        ✅ Time Complexity = O(log n)


    💾 Space Complexity:

        - The algorithm only uses a few variables: start, end, mid.
        - No extra data structures are created.

        ✅ Space Complexity = O(1)
*/