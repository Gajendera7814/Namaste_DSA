/* Sum of all elements in an array. */

const arr = [5, 3, 2, 0, 1];

const sum = (n) => {
    if (n === 0) return arr[0];
    return arr[n] + sum(n - 1);
};

let n = arr.length - 1;
console.log(sum(n));  // Output: 11

/*
    Recursion Diagram
    <---------------->

    sum(4)
    └── arr[4] + sum(3)   --> 1 + 10 = 11
        └── arr[3] + sum(2)   --> 0 + 10 = 10
                └── arr[2] + sum(1)   --> 2 + 8 = 10
                    └── arr[1] + sum(0)   --> 3 + 5 = 8
                            └── arr[0] (Base case) = 5

    Total: 1 + 0 + 2 + 3 + 5 = 11
*/


/*
    ✅ Time Complexity

        - Each call to sum(n) results in exactly one recursive call to sum(n - 1), until the base case is hit.
        - This happens n times, so:

        Time Complexity = O(n)

    ✅ Space Complexity

        - Each recursive call is stored on the call stack until it reaches the base case.
        - This means the maximum depth of recursion is n.
        - There's no extra space used apart from the call stack.

        Space Complexity = O(n)

    
    In Your Case (n = 4):

        Time: 5 calls → O(5)
        Space: 5 call stack frames → O(5)
*/