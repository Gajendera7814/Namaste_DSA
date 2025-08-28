/*
    Find K Closest Elements     Leetcode Problem - 658
    <---------------------->    <--------------------->

    Given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array. 
    The result should also be sorted in ascending order.

    👉 An integer a is closer to x than an integer b if:

        🔸 |a - x| < |b - x|, or
        🔸 |a - x| == |b - x| and a < b
        
    🔁 Example 1:

        🔸 Input: arr = [1, 2, 3, 4, 5], k = 4, x = 3,  Output: [1, 2, 3, 4]

    🔁 Example 2:

        🔸 Input: arr = [1, 1, 2, 3, 4, 5], k = 4, x = -1,  Output: [1, 1, 2, 3]
*/

/*
    🎯 Steps Follows
    <--------------->

    ✅ We apply binary search to find the best starting index of the k closest elements window.
    
    🔁 We compare arr[m + k] - x and x - arr[m] to decide whether to shift the window left or right.
    
    🔸 Once we find the optimal window, return the subarray from index l to l + k - 1.
*/

/*
    🔹 Function Recap

        We’re finding the k closest elements to x in a sorted array using binary search on the window starting index.

        🔸 start = 0, end = arr.length - k
        🔸 Condition compares distance of window edges to x:


    ✅ Case 1: findClosestElements([1, 2, 3, 4, 4, 5, 5, 6, 7], k = 4, x = 6);
    

        🔁 Initialization

            🔸 arr = [1, 2, 3, 4, 4, 5, 5, 6, 7]
            🔸 k = 4
            🔸 x = 6
            🔸 start = 0
            🔸 end = arr.length - k = 9 - 4 = 5

        🔁 Iterations:

            1. mid = 0 + (5 - 0)/2 = 2

                🔹 Compare: arr[mid + k] - x = arr[6] - 6 = 5 - 6 = -1
                🔹 x - arr[mid] = 6 - 3 = 3
                🔹 -1 < 3 → true ⇒ start = 3.

            2. Now start = 3, end = 5

                🔸 mid = 3 + (5 - 3)/2 = 4
                🔸 Compare: arr[8] - 6 = 7 - 6 = 1
                🔸 6 - arr[4] = 6 - 4 = 2
                🔸 1 < 2 → true ⇒ start = 5.

            3. Now start = 5, end = 5 → loop ends.

                🔹 Final slice: arr.slice(5, 9) = [5, 5, 6, 7]

            👉 Answer: [5, 5, 6, 7]


    ✅ Case 2: findClosestElements([1, 2, 3, 4, 4, 5, 6, 7, 7, 8], k = 3, x = 2);
    

        🔁 Initialization
    
            🔸 arr = [1, 2, 3, 4, 4, 5, 6, 7, 7, 8]
            🔸 k = 3
            🔸 x = 2
            🔸 start = 0
            🔸 end = arr.length - k = 10 - 3 = 7
    

        🔁 Iterations:

            1. mid = 0 + (7 - 0)/2 = 3

                🔹 Compare: arr[6] - 2 = 6 - 2=4
                🔹 2 - arr[3] = 2 - 4 = -2
                🔹 4 < -2 → false ⇒ end = 3.

            2. Now start = 0, end = 3

                🔸 mid = 0 + (3 - 0)/2 = 1
                🔸 Compare: arr[4] - 2 = 4 - 2 = 2
                🔸 2 - arr[1] = 2 - 2 = 0
                🔸 2 < 0 → false ⇒ end = 1.

            3. Now start = 0, end = 1

                🔹 mid = 0 + (1 - 0)/2 = 0
                🔹 Compare: arr[3] - 2 = 4 - 2 = 2
                🔹 2 - arr[0] = 2 - 1 = 1
                🔹 2 < 1 → false ⇒ end = 0.

            4. Now start = 0, end = 0 → loop ends.

                🔸 Final slice: arr.slice(0, 3) = [1, 2, 3]

        👉 Answer: [1, 2, 3]

    🎯 Final Outputs

        → [5, 5, 6, 7]
        → [1, 2, 3]
*/

const findClosestElements = (arr, k, x) => {
    let start = 0;
    let end = arr.length - k;

    while (start < end) {
        let mid = start + Math.floor((end - start) / 2);

        if ((arr[mid + k] - x) < (x - arr[mid])) {
            start = mid + 1;
        } else {
            end = mid;
        }
    };

    /*
        let ans = [];
        for(let i = start; i < start + k; i++) {
            ans.push(arr[i]);
        }
        return ans;
    */

   /* OR */
   return arr.slice(end, end + k); /* OR arr.slice(start, start + k); */
};
console.log(findClosestElements([1, 2, 3, 4, 5], k = 4, x = 3));                // Output: [ 1, 2, 3, 4 ]
console.log(findClosestElements([1, 1, 2, 3, 4, 5], k = 4, x = -1));            // Output: [ 1, 1, 2, 3 ]
console.log(findClosestElements([1, 2, 3, 4, 4, 5, 5, 6, 7], k = 4, x = 6));    // Output: [ 5, 5, 6, 7 ]
console.log(findClosestElements([1, 2, 3, 4, 4, 5, 6, 7, 7, 8], k = 3, x = 2)); // Output: [ 1, 2, 3 ]