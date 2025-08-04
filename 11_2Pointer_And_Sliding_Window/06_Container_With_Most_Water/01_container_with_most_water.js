/*
    Container With Most Water     Leetcode Problem - 11
    <----------------------->     <-------------------->

    You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the 
    ith line are (i, 0) and (i, height[i]).

    Find two lines that together with the x-axis form a container, such that the container contains the most water.

    Return the maximum amount of water a container can store.

    Notice that you may not slant the container.


    Example 1:

        Input: height = [1, 8, 6, 2, 5, 4, 8, 3, 7],  Output: 49
        
        Explanation: The above vertical lines are represented by array [1, 8, 6, 2, 5, 4, 8, 3, 7]. 
        In this case, the max area of water (blue section) the container can contain is 49.

    Example 2:

        Input: height = [1, 1],  Output: 1
*/

/*
    Approach :-

    - Initialize two pointers 
        
        start = 0; 
        end = arr.length - 1;
    
    - Calculate the area between the two lines at start and end: area = min(arr[start], arr[end]) * (end - start)

    - Track the maximum area found so far.
    
    - Move the pointer pointing to the shorter line inward (to potentially find a taller line and maximize area).
    
    - Repeat until start < end
*/

/*
    🔍 Initial State

        arr = [1, 8, 6, 2, 5, 4, 8, 3, 7]
        start = 0
        end = 8
        maxWater = 0


    📋 Step-by-step Dry Run Table

        | Iteration | start | end |  arr[start] |  arr[end] | width | height (min) | area | maxWater | Move     |
        |-----------|-------|-----|-------------|-----------|-------|--------------|------|----------|----------|
        |     1     |   0   |  8  |       1     |      7    |   8   |       1      |    8 |        8 | start++  |
        |     2     |   1   |  8  |       8     |      7    |   7   |       7      |   49 |       49 | end--    |
        |     3     |   1   |  7  |       8     |      3    |   6   |       3      |   18 |       49 | end--    |
        |     4     |   1   |  6  |       8     |      8    |   5   |       8      |   40 |       49 | end--    |
        |     5     |   1   |  5  |       8     |      4    |   4   |       4      |   16 |       49 | end--    |
        |     6     |   1   |  4  |       8     |      5    |   3   |       5      |   15 |       49 | end--    |
        |     7     |   1   |  3  |       8     |      2    |   2   |       2      |    4 |       49 | end--    |
        |     8     |   1   |  2  |       8     |      6    |   1   |       6      |    6 |       49 | end--    |
        |     9     |   1   |  1  |       -     |      -    |   -   |       -      |    - |       49 | END LOOP |

    ✅ Final Output ➞ 49
*/

/*
    🧠 Approach:-

    - Start from both ends of the array.
    - Calculate the area using height = min(left, right) and width = end - start.
    - Move the pointer pointing to the shorter height, hoping to find a taller line that might form a bigger container.
*/

const maxArea = (arr) => {
    let start = 0;
    let end = arr.length - 1;
    let maxWater = 0;

    while (start < end) {
        let area = Math.min(arr[start], arr[end]) * (end - start);
        maxWater = Math.max(maxWater, area);
        if (arr[start] < arr[end]) {
            start++;
        } else {
            end--;
        }
    };
    return maxWater;
};
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])); // Output: 49

/*
    ⏱️ Time Complexity: O(n)

        - The while loop runs as long as start < end.
        - Initially, start = 0 and end = n - 1.
        - In each iteration, either start++ or end-- happens — never both.
        - So the total number of iterations is at most n - 1.

        📌 Therefore, the loop runs linearly, and: Time Complexity = O(n)


    ✅ Space Complexity: O(1)

        - The function uses a fixed number of variables: start, end, maxWater, area — all scalar values.
        - No extra arrays, stacks, maps, or recursion are used.

    📌 Therefore: Space Complexity = O(1)
*/