/*
    Maze Path Problem
    <---------------->

    Problem Statement:- Given a maze represented as a grid, to find all possible paths from the top-left corner starting 
    at (0, 0) to the bottom-right corner (endRow, endCol). 
    
    The movements allowed in the maze are:

    1. Horizontal (H): Move one step to the right.
    2. Vertical (V): Move one step down.
    3. Diagonal (D): Move one step diagonally (right and down simultaneously).

    The goal is to print all possible paths to reach the target cell (endRow, endCol) from (currentRow, currentCol). 
    Each path is represented as a string where:
    
    - "H" represents a horizontal move, "V" represents a vertical move, and "D" represents a diagonal move.
*/


/*
    Function to explore all possible paths in a maze from the current position to the target position.
    Parameters:
    - currentRow, currentCol: Represent the current position in the maze.
    - endRow, endCol: Represent the target position in the maze.
    - ans: Accumulates the path taken so far, initially an empty string.
*/


const mazePath = (currentRow, currentCol, endRow, endCol, ans = "") => {
    /* Positive Base case: If the current position matches the target position, print the path and return.*/
    if (currentRow === endRow && currentCol === endCol) {
        console.log(ans);
        return;
    }

    /* Negative Base Case: (Boundary condition) Stop further exploration if the current position exceeds the target bounds.*/
    if (currentRow > endRow || currentCol > endCol) return;

    /* Recursive case: Explore the three possible moves: 1. Horizontal move: Move one step to the right.*/
    mazePath(currentRow, currentCol + 1, endRow, endCol, ans + "H");

    /* 2. Vertical move: Move one step down.*/
    mazePath(currentRow + 1, currentCol, endRow, endCol, ans + "V");

    /* 3. Diagonal move: Move one step diagonally (right and down).*/
    mazePath(currentRow + 1, currentCol + 1, endRow, endCol, ans + "D");
};
mazePath(0, 0, 2, 2);

/*
    Output -

    HHVV
    HVHV
    HVVH
    HVD 
    HDV 
    VHHV
    VHVH
    VHD 
    VVHH
    VDH
    DHV
    DVH
    DD
*/

/*
    ⏱ Time Complexity:

        At each function call, the function makes up to 3 recursive calls:

        - One for right move (H)
        - One for down move (V)
        - One for diagonal move (D)

        So in the worst case, the total number of recursive calls is roughly:

        T(m, n) = 3^{m + n}
            
            m = endRow - currentRow
            n = endCol - currentCol

        In this example: mazePath(0, 0, 2, 2), m = 2, n = 2 → total calls ~ 3^4 = 81

        👉 Final Time Complexity: O(3 ^ { m + n })


    🧠 Space Complexity:

        - The recursive call stack can go as deep as m + n in the worst case (a path of only horizontal and vertical moves).
        - Each recursive call has its own string ans which grows linearly, but due to JavaScript's string immutability, 
          it creates a new string on each call (which is not reused).

        Thus, space complexity is: O(m + n)


    📌 Summary

        - Time Complexity: O(3^(m + n))
        - Space Complexity: O(m + n)
*/



/*<------------------------------------------- Store Results in an Array ------------------------------------------->*/

const mazePaths = (currentRow, currentCol, endRow, endCol, ans = "", results = []) => {
    if (currentRow === endRow && currentCol === endCol) {
        results.push(ans);
        return;
    }

    if (currentRow > endRow || currentCol > endCol) return;

    mazePaths(currentRow, currentCol + 1, endRow, endCol, ans + "H", results); // right
    mazePaths(currentRow + 1, currentCol, endRow, endCol, ans + "V", results); // down
    mazePaths(currentRow + 1, currentCol + 1, endRow, endCol, ans + "D", results); // diagonal

    return results;
};
console.log(mazePaths(0, 0, 2, 2));

// Output: ['HHVV', 'HVHV', 'HVVH', 'HVD',  'HDV',  'VHHV', 'VHVH', 'VHD',  'VVHH', 'VDH',  'DHV',  'DVH', 'DD']
