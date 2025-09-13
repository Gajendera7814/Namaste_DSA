/*
    Balanced Binary Tree    Leetcode Problem - 110
    <------------------->   <--------------------->

    Given a binary tree, determine if it is Height-Balanced - A height-balanced binary tree is a binary tree in which 
    the depth of the two subtrees of every node never differs by more than one.

    🔁 Example 1:

        🔸 Input: root = [3, 9, 20, null, null, 15, 7],  Output: true

    🔁 Example 2:

        🔸 Input: root = [1, 2, 2, 3, 3, null, null, 4, 4],  Output: false

    🔁 Example 3:

        🔸 Input: root = [],  Output: true
*/

/*
    Let’s dry run your isBalanced(root) function step by step for the tree:


       3
     /   \
    9     20
         /  \
       15    7



    🔁  Step 1 — Initial Call: isBalanced(root);

        🔸 root.val = 3

        🔹 ans = true (global flag)

        👉 Calls calculateHeight(root).

    
    🔁 Step 2 — calculateHeight(root = 3):

        🔸 Call calculateHeight(root.left) → calculateHeight(9)
        🔸 Call calculateHeight(root.right) → calculateHeight(20)

        👉 Left Subtree: calculateHeight(9)

            🔸 curr = 9

            🔹 calculateHeight(curr.left) → calculateHeight(null) → returns 0
            🔹 calculateHeight(curr.right) → calculateHeight(null) → returns 0
            🔹 Height of node 9 = 1 + max(0, 0) = 1
            🔹 Difference: |0 - 0| = 0 → balanced → nothing happens to ans

            🌟 Returns 1


        👉 Right Subtree: calculateHeight(20)

            🔸 curr = 20

            🔹 calculateHeight(curr.left) → calculateHeight(15)
            🔹 calculateHeight(curr.right) → calculateHeight(7)

        👉 Left Child: calculateHeight(15)

            🔸 curr = 15

            🔹 calculateHeight(null) → returns 0
            🔹 calculateHeight(null) → returns 0
            🔹 Height of node 15 = 1 + max(0, 0) = 1
            🔹 Difference: |0 - 0| = 0 → balanced

            🌟 Returns 1

        👉 Right Child: calculateHeight(7)

            🔸 curr = 7

            🔹 calculateHeight(null) → returns 0
            🔹 calculateHeight(null) → returns 0
            🔹 Height of node 7 = 1 + max(0, 0) = 1
            🔹 Difference: |0 - 0| = 0 → balanced

            🌟 Returns 1

            🔸 Height of node 20 = 1 + max(1, 1) = 2

            🔸 Difference: |1 - 1| = 0 → balanced

            🌟 Returns 2


    🔁 Step 3 — Back to Root (3):

        🔸 Left subtree height = 1
        🔸 Right subtree height = 2
        🔸 Height of root = 1 + max(1, 2) = 3
        🔸 Difference: |1 - 2| = 1 → balanced → ans remains true

    🔁 Step 4 — Final Result: After calculateHeight(root), the function returns ans, which is: true
    
    🌟 Final Output: true
*/

/*
    ✅ Call Stack Summary Visualization:
    
    calculateHeight(3)
    ├── calculateHeight(9)
    │   ├── calculateHeight(null) → 0
    │   └── calculateHeight(null) → 0
    │   → returns 1
    │
    └── calculateHeight(20)
        ├── calculateHeight(15)
        │   ├── calculateHeight(null) → 0
        │   └── calculateHeight(null) → 0
        │   → returns 1
        │
        └── calculateHeight(7)
            ├── calculateHeight(null) → 0
            └── calculateHeight(null) → 0
            → returns 1
        → returns 2

    → returns 3
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const isBalanced = (root) => {
    let ans = true;

    const calculateHeight = (curr) => {
        if (!curr) return 0;

        let leftHeight = calculateHeight(curr.left);
        let rightHeight = calculateHeight(curr.right);

        if (Math.abs(leftHeight - rightHeight) > 1) {
            ans = ans && false;
        }

        return 1 + Math.max(leftHeight, rightHeight);
    };
    calculateHeight(root);
    return ans;
};

/*
    const root = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
    console.log(isBalanced(root));

    OR
*/

/*
    ✅ Tree Structure Diagram:

       3
     /   \
    9     20
         /  \
       15    7

*/

const root = new TreeNode(3);
root.left = new TreeNode(9);
root.right = new TreeNode(20);
root.right.left = new TreeNode(15);
root.right.right = new TreeNode(7);

console.log(isBalanced(root));

/*
    ✅ Initial Call: isBalanced(root = 3)
    

    ✅ Step 1 — calculateHeight(3)

        calculateHeight(3)
        ├── calculateHeight(9)     // Left Subtree
        └── calculateHeight(20)    // Right Subtree
        

    ✅ Step 2 — calculateHeight(9)
    
        calculateHeight(9)
        ├── calculateHeight(null) → returns 0
        └── calculateHeight(null) → returns 0
        → Height(9) = 1 + max(0, 0) = 1
        → |0 - 0| = 0 → balanced
        

    ✅ Step 3 — calculateHeight(20)

        calculateHeight(20)
        ├── calculateHeight(15)    // Left Child of 20
        │   ├── calculateHeight(null) → returns 0
        │   └── calculateHeight(null) → returns 0
        │   → Height(15) = 1 + max(0, 0) = 1
        │   → |0 - 0| = 0 → balanced
        │
        └── calculateHeight(7)     // Right Child of 20
            ├── calculateHeight(null) → returns 0
            └── calculateHeight(null) → returns 0
            → Height(7) = 1 + max(0, 0) = 1
            → |0 - 0| = 0 → balanced

        → Height(20) = 1 + max(1, 1) = 2
        → |1 - 1| = 0 → balanced
        

    ✅ Step 4 — Back to calculateHeight(3)

        calculateHeight(3)
        ├── Left Height = 1 (from node 9)
        └── Right Height = 2 (from node 20)

        → Height(3) = 1 + max(1, 2) = 3
        → |1 - 2| = 1 → balanced
        

    ✅ Final Result: isBalanced(root) → true
*/


/*
    ⏱️ Time Complexity

        🔸 At each node, the function recursively calculates the height of the left and right subtree.

        🔸 For a tree with N nodes, every node is visited once.

        🔸 Each calculateHeight(curr) call does:

            🔹 2 recursive calls: one for left, one for right.
            🔹 O(1) work (calculating Math.abs, comparison, addition).

        👉 So overall, the time complexity is: O(n), Where n = total number of nodes in the tree.


    💾 Space Complexity

        🔸 Due to recursion, the call stack grows up to the height of the tree.
            
        🔸 In the worst case (completely unbalanced tree), the recursion depth is O(N).

        🔸 In the best case (completely balanced tree), the recursion depth is O(log N).

        👉 So the space complexity is: O(h), Where h = height of the tree.

            🔹 Worst case: O(n)

            🔹 Best case: O(log n)
*/