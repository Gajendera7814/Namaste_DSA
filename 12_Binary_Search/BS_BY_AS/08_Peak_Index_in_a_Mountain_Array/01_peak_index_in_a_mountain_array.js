/*
    Peak Index in a Mountain Array     Leetcode Problem - 852
    <---------------------------->    <--------------------->

    You are given an integer mountain array arr of length n where the values increase to a peak element and then decrease.

    👉 Return the index of the peak element.

    ✅ Your task is to solve it in O(log(n)) time complexity.


    🔁 Example 1:

        🔸 Input: arr = [0, 1, 0],  Output: 1

    🔁 Example 2:

        🔸 Input: arr = [0, 2, 1, 0],  Output: 1

    🔁 Example 3:

        🔸 Input: arr = [0, 10, 5, 2],  Output: 1
*/

/*
    🎯 Steps Follows
    <--------------->

    🔸 Initialize l = 0 and r = arr.length - 1
    
    🔸 Use binary search:
    
        👉 If arr[m + 1] > arr[m], peak is to the right → l = m + 1
        
        👉 Else peak is at m or to the left → r = m
    
    🔸 When loop ends, l (or r) is the peak index.
*/

const peakIndexInMountainArray = (arr) => {
    let start = 0;
    let end = arr.length - 1;

    while (start < end) {
        let mid = start + Math.floor((end - start)/2);

        if (arr[mid + 1] > arr[mid]) {
            start = mid + 1;
        } else {
            end = mid;
        }
    }

    return start; // Or end both are works
};
console.log(peakIndexInMountainArray([0, 1, 0]));               // Output: 1
console.log(peakIndexInMountainArray([0, 2, 1, 0]));            // Output: 1
console.log(peakIndexInMountainArray([0, 2, 5, 3, 2, 1, 0]));   // Output: 2
console.log(peakIndexInMountainArray([0, 2, 5, 7, 10, 6, 3]));  // Output: 4