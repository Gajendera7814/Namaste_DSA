/*
    Unique Paths    Leetcode Problem - 62
    <----------->   <------------------->

    There is a robot on an m x n grid. The robot is initially located at the top-left corner (i.e., grid[0][0]). 
    The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]). The robot can only move either 
    down or right at any point in time.

    Given the two integers m and n, return the number of possible unique paths that the robot can take to reach 
    the bottom-right corner.

    The test cases are generated so that the answer will be less than or equal to 2 * 109.

    Example 1:
        
        Input: m = 3, n = 7,  Output: 28

    Example 2:

        Input: m = 3, n = 2,  Output: 3
    
    Explanation: From the top-left corner, there are a total of 3 ways to reach the bottom-right corner:
    1. Right -> Down -> Down
    2. Down -> Down -> Right
    3. Down -> Right -> Down
*/

const countMazePaths = (currentRow, currentCol, endRow, endCol) => {
    /* Positive Base case: If the current position matches the target position, return 1 (valid path). */
    if (currentRow === endRow && currentCol === endCol) {
        return 1;
    }

    /* Negative Base Case (Boundary condition): Stop further exploration if the current position exceeds the target bounds. */
    if (currentRow > endRow || currentCol > endCol) {
        return 0;
    }

    /* Recursive case: Count paths from Horizontal and Vertical moves. */
    const horizontalPaths = countMazePaths(currentRow, currentCol + 1, endRow, endCol);
    const verticalPaths = countMazePaths(currentRow + 1, currentCol, endRow, endCol);

    return horizontalPaths + verticalPaths;
};
const m = 3, n = 2;
const totalPaths = countMazePaths(0, 0, m - 1, n - 1);
console.log(totalPaths); // Output: 3

console.log(countMazePaths(0, 0, 3 - 1, 7 - 1)); // Output: 28

/*
    ⏱ Time Complexity:

        For each cell (i, j), the function makes two recursive calls:

        - Move right → (i, j + 1)
        - Move down → (i + 1, j)

        This forms a binary recursion tree.

        Let m = number of rows and n = number of columns. The total number of unique recursive calls is exponential in nature.
        Without memoization, the function recomputes subproblems many times.

        👉 time complexity is: O(2 ^ {m + n})


    🧠 Space Complexity:

        - The maximum recursion depth is m + n in the worst case (following one full path).
        - Each recursive call uses constant space.

        So the space complexity (for the call stack) is: O(m + n)


    📌 Final Summary

        Time Complexity: O(2 ^ {m + n})
        Space Complexity: O(m + n)
*/