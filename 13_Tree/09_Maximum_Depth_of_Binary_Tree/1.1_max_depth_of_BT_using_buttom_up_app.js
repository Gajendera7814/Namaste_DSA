/*
    Maximum Depth of Binary Tree    Leetcode Problem - 104
    <-------------------------->    <--------------------->

    Given the root of a binary tree, return its maximum depth.

    A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest 
    leaf node.

    🔁 Example 1:

        🔸 Input: root = [3, 9, 20, null, null, 15, 7],  Output: 3

    🔁 Example 2:

        🔸 Input: root = [1, null, 2],  Output: 2
*/

/*
    🎯 Using Buttom-Up Approach
    <-------------------------->

    🔸 At each level, the maximum depth is determined by the greater depth between the left and right subtrees.
        
        So, maxDepth = Math.max(depth of left subtree, depth of right subtree).

    🔹 maxDepth of ith node = 1 + maxDepth(leftMax, rightMax)
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const maxDepth = (root) => {
    if (!root) return 0;

    let leftMax = maxDepth(root.left);
    let rightMax = maxDepth(root.right);

    return 1 + Math.max(leftMax, rightMax);
};

/*
    Tree structure:

        3
       / \
      9   20
          / \
        15   7
*/

const root = new TreeNode(3);
root.left = new TreeNode(9);
root.right = new TreeNode(20);
root.right.left = new TreeNode(15);
root.right.right = new TreeNode(7);

console.log("Depth of tree is:", maxDepth(root)); // Output: Depth of tree is: 3
