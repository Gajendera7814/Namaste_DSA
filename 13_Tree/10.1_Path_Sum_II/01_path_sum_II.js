/*
    📌 Path Sum II     Leetcode Problem - 113
    <------------->    <--------------------->

    Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values 
    in the path equals targetSum. Each path should be returned as a list of the node values, not node references.

    A root-to-leaf path is a path starting from the root and ending at any leaf node. A leaf is a node with no children.

    🔁 Example 1:

        🔸 Input: root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1],  targetSum = 22
        🔹 Output: [[5, 4, 11, 2], [5, 8, 4, 5]]

        👉 Explanation: There are two paths whose sum equals targetSum:
            5 + 4 + 11 + 2 = 22
            5 + 8 + 4 + 5 = 22

    🔁 Example 2:

        🔸 Input: root = [1,2,3], targetSum = 5
        🔹 Output: []

    🔁 Example 3:

        🔸 Input: root = [1,2], targetSum = 0
        🔹 Output: []
*/

/*
    ✅ Let’s dry run your example step by step:  We’ll trace the DFS traversal for

    🔎 Input: root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1],  targetSum = 22

    🔹 So the tree looks like this:

          5
         / \
        4   8
       /   / \
      11  13  4
     /  \     / \
    7    2   5   1

    🧠 DFS function logic recap: dfs(node, path, sum)
    
        🔸 path = nodes visited so far
        🔸 sum = sum of those node values
        🔸 If leaf and sum + node.val == targetSum → push a copy of path to result
        🔸 Backtrack at the end (path.pop())

    🧩 Step 1

        🔹 Start: node = 5, path = [], sum = 0
        🔹 path = [5]
        🔹 Not a leaf → DFS left and right

    🧩 Step 2 (Go left → node = 4)

        🔸 path = [5, 4], sum = 5
        🔸 Not a leaf → DFS left (11)

    🧩 Step 3 (Go left → node = 11)

        🔹 path = [5, 4, 11], sum = 9
        🔹 Not a leaf → DFS left (7)

    🧩 Step 4 (Go left → node = 7)

        🔸 path = [5, 4, 11, 7], sum = 20
        🔸 Leaf node → check 20 + 7 = 27 ≠ 22
        🔸 ❌ Not valid
        🔸 Backtrack → path = [5, 4, 11]

    🧩 Step 5 (Go right → node = 2)

        🔹 path = [5, 4, 11, 2], sum = 20
        🔹 Leaf node → check 20 + 2 = 22 ✅
        🔹 ✅ Valid path → push [5, 4, 11, 2] to result
        🔹 Backtrack → path = [5, 4, 11]
        🔹 Backtrack again → path = [5, 4]
        🔹 Backtrack → path = [5]

    🧩 Step 6 (Go right of 5 → node = 8)

        🔸 path = [5, 8], sum = 5
        🔸 DFS left (13), then right (4)

    🧩 Step 7 (Go left → node = 13)

        🔹 path = [5, 8, 13], sum = 13
        🔹 Leaf node → check 13 + 13 = 26 ❌
        🔹 Backtrack → path = [5, 8]

    🧩 Step 8 (Go right → node = 4)

        🔸 path = [5, 8, 4], sum = 13
        🔸 DFS left (5), then right (1)

    🧩 Step 9 (Go left → node = 5)

        🔹 path = [5, 8, 4, 5], sum = 17
        🔹 Leaf node → check 17 + 5 = 22 ✅
        🔹 ✅ Valid path → push [5, 8, 4, 5]
        🔹 Backtrack → path = [5, 8, 4]

    🧩 Step 10 (Go right → node = 1)

        🔸 path = [5, 8, 4, 1], sum = 17
        🔸 Leaf node → check 17 + 1 = 18 ❌
        🔸 Backtrack → path = [5, 8, 4]
        🔸 Backtrack → path = [5, 8]
        🔸 Backtrack → path = [5]
        🔸 Backtrack → path = []

    ✅ Final Result: [[5, 4, 11, 2], [5, 8, 4, 5]]
*/


class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const pathSum = (root, targetSum) => {
    const result = [];

    const dfs = (node, path, sum) => {
        if (!node) return;

        /* Include current node in path. */
        path.push(node.val);

        /* Check if it's a leaf and sum matches. */
        if (!node.left && !node.right && sum + node.val === targetSum) {
            result.push([...path]); /* push a copy of the path. */
        } else {
            /* Continue DFS on left and right children. */
            dfs(node.left, path, sum + node.val);
            dfs(node.right, path, sum + node.val);
        }

        /* Backtrack (remove current node before returning). */
        path.pop();
    };

    dfs(root, [], 0);
    return result;
};

/* 
    🌳 BST Structure for Input: root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]

          5
         / \
        4   8
       /   / \
      11  13  4
     /  \     / \
    7    2   5   1

*/

const root = new TreeNode(5);
root.left = new TreeNode(4);
root.right = new TreeNode(8);
root.left.left = new TreeNode(11);
root.left.left.left = new TreeNode(7);
root.left.left.right = new TreeNode(2);
root.right.left = new TreeNode(13);
root.right.right = new TreeNode(4);
root.right.right.left = new TreeNode(5);
root.right.right.right = new TreeNode(1);

const targetSum = 22;

console.log(pathSum(root, targetSum));  // Output: [ [5, 4, 11, 2], [5, 8, 4, 5] ]