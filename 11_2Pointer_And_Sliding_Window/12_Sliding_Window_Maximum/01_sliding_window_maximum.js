/*
    Sliding Window Maximum     Leetcode Problem - 239
    <--------------------->    <--------------------->

    You are given an array of integers nums, there is a sliding window of size k which is moving from the very left 
    of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves 
    right by one position.

    Return the max sliding window.

    Example 1:

        Input: nums = [1, 3, -1, -3, 5, 3, 6, 7],  k = 3,  Output: [3, 3, 5, 5, 6, 7]

        Explanation:

            Window position            Max
        -------------------------     -----
        [1  3  -1] -3  5  3  6  7       3
         1 [3  -1  -3] 5  3  6  7       3
         1  3 [-1  -3  5] 3  6  7       5
         1  3  -1 [-3  5  3] 6  7       5
         1  3  -1  -3 [5  3  6] 7       6
         1  3  -1  -3  5 [3  6  7]      7


    Example 2:

        Input: nums = [1],  k = 1,  Output: [1]
*/

/*
    Approach :-

    Initialize:

        - result[] to store result.
        - queue[] to store elements in decreasing order (front always holds the max).
        - Two pointers: i (window start) and j (window end).

    Traverse the array :

        - Remove elements from the back of the queue if they are smaller than current (arr[j]), since they can't be max.
        - Add arr[j] to the queue.

    When window size k is hit (j >= k - 1):
    
        - Push the front of the queue to result (it's the current max).
        - If the element going out of the window (arr[i]) is equal to the front of the queue, remove it (queue.shift()).
        - Move window ahead by incrementing i.

    Return the result array result.
*/

/*
    📌 Key Concepts:

    * queue stores potential max values in decreasing order for the current window.
    * queue[0] is always the maximum of the current window.
    * When a new element comes in, remove all smaller elements from the end of the queue.
    * When the window slides, if the element going out (arr[i]) is at the front of the queue, remove it.

    🧮 Dry Run (with table):

    Input: arr = [1, 3, -1, -3, 5, 3, 6, 7], k = 3

    Initialize: result = [], queue = [], i = 0, j = 0

    | j |  arr[j] | queue before | queue after  | result              | action                                                         |
    |---|---------|--------------|--------------|---------------------|----------------------------------------------------------------|
    | 0 | 1       | []           |  [1]         | []                  | Push 1 to queue                                                |
    | 1 | 3       | [1]          |  [3]         | []                  | 3 > 1 → pop 1, push 3                                          |
    | 2 | -1      | [3]          |  [3, -1]     | [3]                 | Window formed → push queue[0] = 3 to result                    |
    | 3 | -3      | [3, -1]      |  [3, -1, -3] | [3, 3]              | Push -3, window → arr[i] = 1 ≠ queue[0] → no shift             |
    | 4 | 5       | [3, -1, -3]  |  [5]         | [3, 3, 5]           | Pop all smaller → push 5, arr[i] = 3 == queue[0] → shift queue |
    | 5 | 3       | [5]          |  [5, 3]      | [3, 3, 5, 5]        | Push 3, arr[i]=-1 ≠ queue[0]                                   |
    | 6 | 6       | [5, 3]       |  [6]         | [3, 3, 5, 5, 6]     | Pop 5 & 3 → push 6, arr[i]=-3 ≠ queue[0]                       |
    | 7 | 7       | [6]          |  [7]         | [3, 3, 5, 5, 6, 7]  | Pop 6 → push 7, arr[i] = 5 == queue[0] → shift queue           |

    ✅ Final Output: [3, 3, 5, 5, 6, 7]
*/

const maxSlidingWindow = (arr, k) => {
    let result = [];
    let queue = [];  /* Stores elements in decreasing order */

    let i = j = 0;

    while (j < arr.length) {
        /* Remove elements smaller than arr[j] from back */
        while (queue.length && arr[j] > queue[queue.length - 1]) {
            queue.pop();
        }

        /* Push current element */
        queue.push(arr[j]);

        /* When window size is at least k */
        if (j >= k - 1) {
            result.push(queue[0]);  /* Front is max of current window */

            /* If element leaving the window is max, remove it from front */
            if (arr[i] == queue[0]) queue.shift();
            ++i;
        }
        ++j;
    }
    return result;
};
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)); // Output: [ 3, 3, 5, 5, 6, 7 ]


/*
    ⏱️ Time Complexity: O(n)

        Breakdown:

        - The outer loop runs n times where n = arr.length.
        - Each element is pushed into the queue exactly once.
        - Each element is popped from the queue at most once.
        - So in total, the inner while loop (which pops from the queue) runs O(n) times across the entire execution, 
          not per iteration.

        📌 So the total time complexity is O(n).


    🧠 Space Complexity: O(k)

        Breakdown:

        - queue can hold at most k elements (in worst case, a decreasing sequence of size k).
        - result array will contain n - k + 1 elements, but that’s considered output size and doesn't count toward 
          auxiliary space.

        📌 So the space complexity is O(k) due to the size of the queue.
*/