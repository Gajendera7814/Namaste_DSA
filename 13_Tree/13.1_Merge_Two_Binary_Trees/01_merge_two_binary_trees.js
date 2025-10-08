/*
    📌 Merge Two Binary Trees     Leetcode Problem - 617
    <------------------------>    <-------------------->

    You are given two binary trees root1 and root2.

    Imagine that when you put one of them to cover the other, some nodes of the two trees are overlapped while the others are not.
    You need to merge the two trees into a new binary tree. The merge rule is that if two nodes overlap, then sum node values up 
    as the new value of the merged node. Otherwise, the NOT null node will be used as the node of the new tree.

    🔸 Return the merged tree.

    👉 Note: The merging process must start from the root nodes of both trees.


    🔁 Example 1:

        🔸 Input: root1 = [1, 3, 2, 5],  root2 = [2, 1, 3, null, 4, null, 7]
        🔹 Output: [3, 4, 5, 5, 4, null, 7]

    🔁 Example 2:

        🔸 Input: root1 = [1],  root2 = [1, 2]
        🔹 Output: [2, 2]
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

var mergeTrees = function(root1, root2) {
    /* If one of them is null, return the other */
    if (!root1) return root2;
    if (!root2) return root1;

    /* Merge current nodes */
    const merged = new TreeNode(root1.val + root2.val);

    /* Recursively merge left and right */
    merged.left = mergeTrees(root1.left, root2.left);
    merged.right = mergeTrees(root1.right, root2.right);

    return merged;
};

/* 
    🌳 Tree 1:

        1
       / \
      3   2
     /
    5

    🌳 Tree 2:

        2
       / \
      1   3
       \    \
        4    7

    🌳 Merged Tree (Sum of overlapping nodes):

        3
       / \
      4   5
     / \    \
    5   4    7

*/

// Build root1
const root1 = new TreeNode(1);
root1.left = new TreeNode(3);
root1.right = new TreeNode(2);
root1.left.left = new TreeNode(5);

// Build root2
const root2 = new TreeNode(2);
root2.left = new TreeNode(1);
root2.right = new TreeNode(3);
root2.left.right = new TreeNode(4);
root2.right.right = new TreeNode(7);

// Merge the trees
const mergedRoot = mergeTrees(root1, root2);


/* Helper function to print tree level-order as an array */
const treeToArray = (root) => {
    if (!root) return [];
    const result = [];
    const queue = [root];

    while (queue.length) {
        const node = queue.shift();
        if (node) {
            result.push(node.val);
            queue.push(node.left);
            queue.push(node.right);
        } else {
            result.push(null);
        }
    }

    /* Remove trailing nulls for clean output */
    while (result[result.length - 1] === null) {
        result.pop();
    }
    return result;
};

console.log(treeToArray(mergedRoot)); // Output: [3, 4, 5, 5, 4, null, 7]