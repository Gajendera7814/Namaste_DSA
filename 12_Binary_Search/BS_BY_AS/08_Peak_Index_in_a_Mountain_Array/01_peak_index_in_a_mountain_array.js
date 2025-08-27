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


/*
    🔹 Case 1: arr = [0, 2, 5, 3, 2, 1, 0]

        🔁 We want the peak → 5 at index 2.

        👉 start = 0, end = 6


        🎯 Iteration 1:

            🔸 mid = 0 + (6 - 0)/2 = 3
            
            🔸 arr[mid] = arr[3] = 3
            🔸 arr[mid + 1] = arr[4] = 2

            🔁 Condition: arr[4] > arr[3]? ❌ (2 > 3 false)
            
            So, end = mid = 3

            👉 start = 0, end = 3


        🎯 Iteration 2:

            🔸 mid = 0 + (3 - 0)/2 = 1

            🔸 arr[mid] = arr[1] = 2
            🔸 arr[mid + 1] = arr[2] = 5

            🔁 Condition: 5 > 2 ✅

            So, start = mid+1 = 2

            👉 start = 2, end = 3


        🎯 Iteration 3:

            🔸 mid = 2 + (3 - 2)/2 = 2
            
            🔸 arr[mid] = 5
            🔸 arr[mid + 1] = arr[3] = 3
            
            🔁 Condition: 3 > 5 ❌
            
            So, end = mid = 2

            👉 start = 2, end = 2  → loop stops


        🔍 Return start = 2 ✅ Peak index found.

    
    🔹 Case 2: arr = [0, 2, 5, 7, 10, 6, 3]

        We want the peak → 10 at index 4.

        start = 0, end = 6


        🎯 Iteration 1:

            🔸 mid = 0 + (6 - 0)/2 = 3
            
            🔸 arr[mid] = 7
            🔸 arr[mid + 1] = 10
            
            🔁 Condition: 10 > 7 ✅
            
            So, start = mid+1 = 4

            👉 start = 4, end = 6


        🎯 Iteration 2:

            🔸 mid = 4 + (6 - 4)/2 = 5

            🔸 arr[mid] = 6
            🔸 arr[mid + 1] = 3

            🔁 Condition: 3 > 6 ❌

            So, end = mid = 5

            👉 start = 4, end = 5


        🎯 Iteration 3:

            🔸 mid = 4 + (5 - 4)/2 = 4

            🔸 arr[mid] = 10
            🔸 arr[mid + 1] = 6

            🔁 Condition: 6 > 10 ❌

            So, end = mid = 4

            👉 start = 4, end = 4 → loop stops


        🔍 Return start = 4 ✅ Peak index found.


    ✅ Final Outputs:

    🔹 For [0, 2, 5, 3, 2, 1, 0] → 2
    🔸 For [0, 2, 5, 7, 10, 6, 3] → 4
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