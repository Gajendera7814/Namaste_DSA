/*
    Daily Temperatures    Leetcode Problem - 739
    <---------------->    <--------------------->

    Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] 
    is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for 
    which this is possible, keep answer[i] == 0 instead.

 
    Example 1:

        Input: temperatures = [73, 74, 75, 71, 69, 72, 76, 73]
        Output: [1, 1, 4, 2, 1, 1, 0, 0]

    Example 2:

        Input: temperatures = [30, 40, 50, 60]
        Output: [1, 1, 1, 0]

    Example 3:

        Input: temperatures = [30, 60, 90]
        Output: [1, 1, 0]
*/

/*
    Approach:
    
    - Traverse from right to left (last to first day).

    - Stack stores indices of days with temperatures in decreasing order.

    - For each element:
        - Pop from stack until you find a warmer day.
        - If stack is not empty, the top is the next warmer day → store the difference.
        - Push current day index onto the stack.
*/

/*
    ✅ Dry Run for Input: arr = [73, 74, 75, 71, 69, 72, 76, 73]


    👉 Initialize:

        n = 8
        ans = [0, 0, 0, 0, 0, 0, 0, 0]
        stack = []
        Push last index → stack = [7] (arr\[7] = 73)


    🔁 Loop from i = 6 to 0:

        👉 i = 6 → arr[6] = 76

            top = 7 → arr[6] >= arr[7] → 76 >= 73 → pop 7
            Stack becomes []
            Stack empty → no warmer day → ans[6] = 0
            Push 6 → stack = [6]

        
        👉 i = 5 → arr[5] = 72

            top = 6 → arr[5] < arr[6] → 72 < 76
            Warmer day at 6 → ans[5] = 6 - 5 = 1
            Push 5 → stack = [6, 5]


        👉 i = 4 → arr[4] = 69

            top = 5 → arr[4] < arr[5] → 69 < 72
            Warmer day at 5 → ans[4] = 5 - 4 = 1
            Push 4 → stack = [6, 5, 4]


        👉 i = 3 → arr[3] = 71

            top = 4 → arr[3] >= arr[4] → 71 >= 69 → pop 4 → stack = [6, 5]
            top = 5 → arr[3] < arr[5] → 71 < 72
            Warmer day at 5 → ans[3] = 5 - 3 = 2
            Push 3 → stack = [6, 5, 3]


        👉 i = 2 → arr[2] = 75

            top = 3 → arr[2] >= arr[3] → 75 >= 71 → pop 3
            top = 5 → arr[2] >= arr[5] → 75 >= 72 → pop 5
            top = 6 → arr[2] < arr[6] → 75 < 76
            Warmer day at 6 → ans[2] = 6 - 2 = 4
            Push 2 → stack = [6, 2]


        👉 i = 1 → arr[1] = 74

            top = 2 → arr[1] < arr[2] → 74 < 75
            Warmer day at 2 → ans[1] = 2 - 1 = 1
            Push 1 → stack = [6, 2, 1]


        👉 i = 0 → arr[0] = 73

            top = 1 → arr[0] < arr[1] → 73 < 74
            Warmer day at 1 → ans[0] = 1 - 0 = 1
            Push 0 → stack = [6, 2, 1, 0]


        ✅ Final Output: [1, 1, 4, 2, 1, 1, 0, 0]


    ✅ Final State: stack = [6, 2, 1, 0] (indices of unresolved colder days)
*/

const dailyTemperatures = (arr) => {
    let stack = [];
    let n = arr.length;
    let ans = Array(n).fill(0);

    stack.push(n - 1);
    for (let i = n - 2; i >= 0; i--) {
        while (stack.length) {
            let top = stack[stack.length - 1];

            if (arr[i] >= arr[top]) {
                stack.pop();
            } else {
                ans[i] = top - i;
                break;
            }
        }
        stack.push(i);
    }
    return ans;
};
console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])); // Output: [ 1, 1, 4, 2, 1, 1, 0, 0 ]


/*
    ⏱️ Time Complexity: O(n)

        - Every element is pushed and popped at most once from the stack.

        - The while loop inside the for loop seems nested, but:

            - Total number of stack operations over the entire run = O(n).

        - So, even though the inner loop may run multiple times in total, it is amortized O(n).


        🧠 Why not O(n^2)?

        - It looks like it might be O(n²) because of the nested loop, but that’s not true:

            - Because each element is popped from the stack only once, total pops across all iterations is at most n.


    💾 Space Complexity: O(n)

        Stack: At most n elements in worst case (strictly decreasing temps).
        ans[]: Stores n answers.
*/