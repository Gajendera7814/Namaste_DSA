/*
    3Sum      Leetcode Problem - 15
    <--->     <-------------------->

    Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, 
    and nums[i] + nums[j] + nums[k] == 0.

    Notice that the solution set must not contain duplicate triplets.

 
    Example 1:

        Input: nums = [-1, 0, 1, 2, -1, -4], Output: [[-1, -1, 2], [-1, 0, 1]]
        
        Explanation: 

        nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
        nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
        nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.

        - The distinct triplets are [-1,0,1] and [-1,-1,2].
        - Notice that the order of the output and the order of the triplets does not matter.


    Example 2:

        Input: nums = [0, 1, 1],  Output: []

        Explanation: The only possible triplet does not sum up to 0.


    Example 3:

        Input: nums = [0, 0, 0], Output: [[0, 0, 0]]

        Explanation: The only possible triplet sums up to 0.
*/

/*
    Approach :-

    👉 Sort the array: Sorting helps efficiently avoid duplicates and use the two-pointer technique.
    
    👉 Fix one number: Loop through each element nums[i] as a fixed number, and for each i, find pairs (j, k).
    
    👉 Two-pointer approach:
        
        Set two pointers: left = i + 1, right = nums.length - 1

    👉 Move them based on the sum:

        If sum > 0 → move right leftward.
        If sum < 0 → move left rightward.
        If sum == 0 → valid triplet found → store and skip duplicates.

    👉 Avoid duplicates: Skip duplicate values for nums[i] and nums[left] to ensure unique triplets.
*/

/*
    Input: [-1, 0, 1, 2, -1, -4])

    
    🔧 Step 1: Sort the array

        arr = [-4, -1, -1, 0, 1, 2]

    🧠 Step-by-Step Dry Run

        We fix arr[x], then use two pointers (i, j) to find the remaining two numbers such that the sum is zero.


    🔁 Outer loop: x = 0

        arr[x] = -4
        i = x + 1 = 1, j = 5

        ➤ First iteration inside twoSum:

            arr[i] = -1, arr[j] = 2
            sum = -4 + (-1) + 2 = -3 < 0 → move i++
            i = 2

        ➤ Second iteration:

            arr[i] = -1, arr[j] = 2
            sum = -3 → i++
            i = 3

        ➤ Third iteration:

            arr[i] = 0, arr[j] = 2
            sum = -2 → i++
            i = 4

        ➤ Fourth iteration:

            arr[i] = 1, arr[j] = 2
            sum = -1 → i++
            i = 5

        Now: i === j → end of this x = 0


    🔁 Outer loop: x = 1

        arr[x] = -1
        i = 2, j = 5

        ➤ First iteration:

            arr[i] = -1, arr[j] = 2
            sum = -1 + (-1) + 2 = 0 ✅ match
            Push: [-1, -1, 2]

            i++ → 3, j-- → 4

        ➤ Second iteration:

            arr[i] = 0, arr[j] = 1
            sum = -1 + 0 + 1 = 0 ✅ match
            Push: [-1, 0, 1]

            i++ → 4, j-- → 3

        Now: i >= j → done with x = 1


    🔁 Outer loop: x = 2

        arr[x] = -1, but arr[x] === arr[x - 1] → skip (to avoid duplicate triplets)


    🔁 Outer loop: x = 3

        arr[x] = 0
        i = 4, j = 5

        ➤ First iteration:

            arr[i] = 1, arr[j] = 2
            sum = 0 + 1 + 2 = 3 > 0 → j-- → 4

        Now: i === j → done with x = 3


    🔁 Outer loop: x = 4

        arr[x] = 1, i = 5, j = 5 → i === j → nothing to check


    🔁 Outer loop: x = 5

        arr[x] = 2, i = 6 > arr.length → loop ends

    ✅ Final Output: [ [-1, -1, 2], [-1, 0, 1] ]
*/

const threeSum = (arr) => {
    arr.sort((a, b) => a - b);
    let ans = [];

    for (let i = 0; i < arr.length; i++) {
        /* Skip duplicate elements to avoid duplicate triplets */
        if (arr[i] != arr[i - 1]) {
            twoSum(arr, i, ans); /* Call helper to find the other two elements */
        }
    }

    return ans;
};

/* Helper function to find two elements such that arr[i] + arr[j] + arr[x] == 0 */
const twoSum = (arr, x, ans) => {
    let i = x + 1;
    let j = arr.length - 1;

    while (i < j) {
        let sum = arr[i] + arr[j] + arr[x];

        if (sum < 0) {
            i++;
        } else if (sum > 0) {
            j--;
        } else {
            /* Found a valid triplet */
            ans.push([arr[x], arr[i], arr[j]]);
            i++;
            j--;

            /* Skip duplicate elements to avoid duplicate triplets */
            while (i < j && arr[i] === arr[i - 1]) {
                i++;
            }
        }
    }
};

console.log(threeSum([-1, 0, 1, 2, -1, -4]));

/*
    ⏱️ Time Complexity = O(n²)

        1. Sorting the array

            Takes: O(n log n)

        2. Outer loop (iterating with i from 0 to n - 1)

            Runs up to n times.

        3. Inner two-pointer scan per iteration

            Each twoSum() call runs in O(n) time in the worst case (since i and j sweep once across the remaining array).


        📌 So total becomes: O(n log n) for sorting + O(n²) for outer + inner loop


    🧠 Space Complexity = O(k), Where k is the number of valid triplets stored in ans.

        - No extra space is used apart from:

            - The ans array to store results.

        - No hash sets or maps or recursion used.

    👉 If we don't count the result, extra space is: O(1)
*/