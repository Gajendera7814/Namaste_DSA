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

/*
    ✅ Tree Structure:

        3
       / \
      9   20
          / \
         15   7


    ✅ Function Call: maxDepth(root); → where root.val = 3


    🔁 Step 1: At Node 3

        🔸 Call maxDepth(root.left) → Node 9
        🔹 Call maxDepth(root.right) → Node 20

    🔁 Step 2: At Node 9 (Leaf Node)

        🔸 maxDepth(root.left) → null → returns 0
        🔹 maxDepth(root.right) → null → returns 0
        
            Return: 1 + Math.max(0, 0) = 1

        👉 So, leftMax = 1

    🔁 Step 3: At Node 20

        🔸 Call maxDepth(root.left) → Node 15
        🔹 Call maxDepth(root.right) → Node 7

    🔁 Step 4: At Node 15 (Leaf Node)

        🔸 maxDepth(root.left) → null → returns 0
        🔹 maxDepth(root.right) → null → returns 0
        
        Return: 1 + Math.max(0, 0) = 1

        👉 So, leftMax (for Node 20) = 1


    🔁 Step 5: At Node 7 (Leaf Node)

        🔸 maxDepth(root.left) → null → returns 0
        🔹 maxDepth(root.right) → null → returns 0
        
            Return: 1 + Math.max(0, 0) = 1

        👉 So, rightMax (for Node 20) = 1

            Now for Node 20:  1 + Math.max(1, 1) = 2

        👉 So, rightMax = 2


    🔁 Step 6: At Root (Node 3)

        🔸 Final result: 1 + Math.max(1, 2) = 3

    ✅ Final Output: 3

    ✅ Summary of Dry Run:

        🔸 Left subtree depth (from Node 9) → 1
        🔹 Right subtree depth (from Node 20 → 15 and 7) → 2
        🔸 Total max depth = 1 (root) + max(1, 2) = 3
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
