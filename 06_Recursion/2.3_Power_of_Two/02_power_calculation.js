/*
    Power Calculation
    <---------------->

    Example 1:

        Input: a = 2, b = 3,  Output: 8

        Explanation: 2³ = 2 x 2 x 2 = 8

    Example 2:
        
        Input: a = 3, b = 3,    Output: 27

        Explanation: 3³ = 3 x 3 x 3 = 27

    Base Case - 2⁰ = 1
*/

/*
    ✅ Recursive Diagram

    power(2, 3)
    └── 2 x power(2, 2)
            └── 2 x power(2, 1)
                └── 2 x power(2, 0)
                        └── 1  (Base case)

    Final Result: 2 x 2 x 2 x 1 = 8
*/

const power = (a, b) => {
    if (b === 0) return 1;

    return a * power(a, b - 1);
};
console.log(power(2, 3));  /* Output: 8 */
console.log(power(3, 3));  /* Output: 27 */

/*
    ⏱ Time Complexity: O(b)

        - Each recursive call reduces the exponent b by 1.
        - So it makes b recursive calls before reaching the base case (b === 0).

        👉 Time Complexity = O(b)

    
    🧠 Space Complexity: O(b)

        - Each recursive call adds a new frame to the call stack.
        - Since the depth of recursion is b, the call stack holds b frames.

        👉 Space Complexity = O(b)

        
    Example:

        power(2, 3) makes 3 recursive calls → O(3)
        power(2, 1000) makes 1000 calls → O(1000)
*/