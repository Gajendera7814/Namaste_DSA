/*
    📌 Binary Tree Maximum Path Sum      Leetcode Problem - 124
    <------------------------------>     <--------------------->

    A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge 
    connecting them. A node can only appear in the sequence at most once. Note that the path does not need to pass 
    through the root.

    🔸 The path sum of a path is the sum of the node's values in the path.

    ✅ Given the root of a binary tree, return the maximum path sum of any non-empty path.

    🔁 Example 1:

        🔸 Input: root = [1, 2, 3],  Output: 6
        🔹 Explanation: The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6.

    🔁 Example 2:

        🔸 Input: root = [-10, 9, 20, null, null, 15, 7],  Output: 42
        🔹 Explanation: The optimal path is 15 -> 20 -> 7 with a path sum of 15 + 20 + 7 = 42.
*/

/*
    🎯 Approach
    <----------->

    🔸 At each node, calculate:

        🔹 maxLeft: max gain from the left subtree (0 if negative).
        🔹 maxRight: max gain from the right subtree (0 if negative)

    🔸 The local max path passing through current node is: curr.val + maxLeft + maxRight

    🔸 Update the global max sum (maxSumPath) with the local max.

    🔸 Return the max gain to the parent node: curr.val + max(maxLeft, maxRight)
*/


/*
    ✅ Let’s do a dry run of the updated tree step by step -

    🔄 The tree we’re working on is:

               5
             /   \
          -6       2
                 /   \
                8     4
               / \
             -1   5

    🔁 Step 1: Function Overview

        🔸 traversal(node) returns the max path sum from this node → upward (only one side).
        🔸 maxSumPath is a global maximum across all nodes (can include left + right).

    🔁 Step 2: Start from bottom nodes

        👉 At Node -1

            🔹 Left = 0, Right = 0
            🔹 currMax = -1 + 0 + 0 = -1
            🔹 maxSumPath = max(-∞, -1) = -1
            🔹 Return -1 + max(0,0) = -1

        👉 At Node 5 (right child of 8)

            🔸 Left = 0, Right = 0
            🔸 currMax = 5
            🔸 maxSumPath = max(-1, 5) = 5
            🔸 Return 5

    🔁 Step 3: 
    
        👉 At Node 8

            🔹 Left = max(0, -1) = 0 (ignore negative)
            🔹 Right = max(0, 5) = 5
            🔹 currMax = 8 + 0 + 5 = 13
            🔹 maxSumPath = max(5, 13) = 13
            🔹 Return 8 + max(0, 5) = 13

    🔁 Step 4: 
        
        👉 At Node 4

            🔸 Left = 0, Right = 0
            🔸 currMax = 4
            🔸 maxSumPath = max(13, 4) = 13
            🔸 Return 4

    🔁 Step 5: 
    
        👉 At Node 2

            🔹 Left = 13 (from node 8)
            🔹 Right = 4
            🔹 currMax = 2 + 13 + 4 = 19
            🔹 maxSumPath = max(13, 19) = 19
            🔹 Return 2 + max(13, 4) = 15

    🔁 Step 6: 
        
        👉 At Node -6

            🔸 Left = 0, Right = 0
            🔸 currMax = -6
            🔸 maxSumPath = max(19, -6) = 19
            🔸 Return -6

    🔁 Step 7: 
    
        👉 At Root Node 5

            🔹 Left = max(0, -6) = 0
            🔹 Right = 15 (from node 2)
            🔹 currMax = 5 + 0 + 15 = 20
            🔹 maxSumPath = max(19, 20) = 20
            🔹 Return 5 + 15 = 20

    ✅ Final Answer: maxSumPath = 20

    📌 Path contributing to max sum:
        
        👉 -1 (ignored since negative)
        👉 5 (child of 8) + 8 + 2 + 4 + 5 (root) = 20

*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const maxPathSum = (root) => {
    let maxSumPath = -Infinity;

    const traversal = (curr) => {
        /* Base Case: null node gives 0. */
        if (!curr) return 0;
        
        /* Recursively calculate the maximum contribution from left & right subtrees. */
        let maxLeft = Math.max(0, traversal(curr.left));    /* ignore negative paths. */
        let maxRight = Math.max(0, traversal(curr.right));  /* ignore negative paths. */
        
        /* Calculate current path sum including this node. */
        currMax = curr.val + maxLeft + maxRight;

        /* Update global maximum if current path is greater. */
        maxSumPath = Math.max(currMax, maxSumPath);

        /* Return the maximum path sum that can be extended to parent. */
        return curr.val + Math.max(maxLeft, maxRight);
    }
    traversal(root);

    /* return global maximum. */
    return maxSumPath;
};

/*
    🌳 Tree Structure: [5, -6, 2, null, null, 8, 4, -1, 5]

               5
             /   \
          -6       2
                 /   \
                8     4
               / \
             -1   5
*/

const root = new TreeNode(5);
root.left = new TreeNode(-6);
root.right = new TreeNode(2);

root.right.left = new TreeNode(8);
root.right.right = new TreeNode(4);

root.right.left.left = new TreeNode(-1);
root.right.left.right = new TreeNode(5);

console.log(maxPathSum(root)); // 👉 Output: 20

/*
    ⏱️ Time Complexity

        Let n is the number of nodes in the tree.

        🔸 We visit every node once using recursion (traversal).

        🔸 At each node, we do:

            🔹 Recursive calls to left & right children.
            🔹 Constant-time operations: Math.max, additions, and comparisons.

        👉 So overall, the time complexity is: O(n)


    💾 Space Complexity

        📌 There are two factors:

        🔸 1. Recursive call stack:

            🔹 In the worst case (skewed tree → like a linked list), recursion goes O(h) deep, where h is tree height.
            🔹 h = n in worst case, h = log n in balanced tree.
                        
        🔸 Extra variables:

            🔹 We only use a few extra variables (maxSumPath, currMax, etc.), which is O(1).

        👉 So, total space complexity → O(h), where h = height of the tree.

            🔸 Worst-case (skewed tree): O(n)
            🔸 Best-case (balanced tree): O(log n)
*/