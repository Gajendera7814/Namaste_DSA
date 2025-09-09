/*
    Path Sum     Leetcode Problem - 112
    <------->    <--------------------->

    Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such 
    that adding up all the values along the path equals targetSum.

    A leaf is a node with no children.

    🔁 Example 1:

        🔸 Input: root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1],  targetSum = 22
        🔹 Output: true

        👉 Explanation: The root-to-leaf path with the target sum is shown.

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3],  targetSum = 5
        🔹 Output: false

        👉 Explanation: There are two root-to-leaf paths in the tree:

            (1 --> 2): The sum is 3.
            (1 --> 3): The sum is 4.

            There is no root-to-leaf path with sum = 5.

    🔁 Example 3:

        🔸 Input: root = [], targetSum = 0
        🔹 Output: false
        
        👉 Explanation: Since the tree is empty, there are no root-to-leaf paths.
*/

/*
    🎯 Using Bottom Up Approach
    <--------------------------->

    🔸 Base Case: If the node is null, return false.
    🔹 If it’s a leaf node (no left or right child), check if node.val === targetSum.

    🔸 Recursive Case:
    
        🔹 Subtract the current node's value from targetSum.
        🔹 Recursively check left and right subtrees with the updated sum.
    
    🔸 Return: Return true if any path in left or right subtree matches the condition.
*/

/*
    ✅ Tree Structure:

          5
        /   \
      4       8
    /       /   \
  11      13    4
 /   \             \
7     2             1


    ✅ Call: hasPathSum(root, 22)

        🔸 root.val = 5
        🔹 Is it a leaf? → No
        🔸 Recurse left and right with targetSum - root.val = 22 - 5 = 17


    📦 Left Subtree: hasPathSum(root.left (4), 17)

        🔸 root.val = 4
        🔹 Is it a leaf? → No
        🔸 Recurse left and right with targetSum - root.val = 17 - 4 = 13


    📦 Left Subtree: hasPathSum(root.left.left (11), 13)

        🔸 root.val = 11
        🔹 Is it a leaf? → No
        🔸 Recurse left and right with targetSum - root.val = 13 - 11 = 2


    📦 Left Leaf: hasPathSum(root.left.left.left (7), 2)

        🔸 root.val = 7
        🔹 Is it a leaf? → Yes
        🔸 Is 7 === 2 → No → returns false


    📦 Right Leaf: hasPathSum(root.left.left.right (2), 2)

        🔸 root.val = 2
        🔹 Is it a leaf? → Yes
        🔸 Is 2 === 2 → Yes → returns true

        👉 So, hasPathSum(root.left.left, 13) returns: false || true → true


    🔁 Right Subtree: hasPathSum(root.left.right, 13)

        🔹 root.left.right is null → returns false.

        👉 So, hasPathSum(root.left, 17) returns: true || false → true


    🔁 Right Subtree: hasPathSum(root.right (8), 17)

        🔹 root.val = 8
        🔸 Is it a leaf? → No
        🔹 Recurse left and right with targetSum - root.val = 17 - 8 = 9


    🔁 Left Leaf: hasPathSum(root.right.left (13), 9)

        🔹 root.val = 13
        🔸 Is it a leaf? → Yes
        🔹 Is 13 === 9 → No → returns false


    🔁 Right Subtree: hasPathSum(root.right.right (4), 9)

        🔹 root.val = 4
        🔸 Is it a leaf? → No
        🔹 Recurse left and right with targetSum - root.val = 9 - 4 = 5


    🔁 Left: hasPathSum(root.right.right.left, 5)

        🔸 root.right.right.left is null → returns false.


    🔁 Right Leaf: hasPathSum(root.right.right.right (1), 5)

        🔹 root.val = 1
        🔸 Is it a leaf? → Yes
        🔹 Is 1 === 5 → No → returns false

        👉 So, hasPathSum(root.right.right, 9) returns: false || false → false

        👉 So, hasPathSum(root.right, 17) returns: false || false → false

    ✅ Final Result: true || false → true

    🎯 Found Path: 5 → 4 → 11 → 2 = 5 + 4 + 11 + 2 = 22
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const hasPathSum = (root, targetSum) => {
    if (!root) return false;

    if (!root.left && !root.right) {
        return root.val === targetSum;
    }

    let leftSubTreeHasPathSum = hasPathSum(root.left, targetSum - root.val);
    let rightSubTreeHasPathSum = hasPathSum(root.right, targetSum - root.val);

    return leftSubTreeHasPathSum || rightSubTreeHasPathSum;
};

/*
    Tree structure:

          5
        /   \
      4       8
    /       /   \
  11      13    4
 /   \             \
7     2             1

*/

const root = new TreeNode(5);
root.left = new TreeNode(4);
root.right = new TreeNode(8);

root.left.left = new TreeNode(11);
root.right.left = new TreeNode(13);
root.right.right = new TreeNode(4);

root.left.left.left = new TreeNode(7);
root.left.left.right = new TreeNode(2);
root.right.right.right = new TreeNode(1);

console.log(hasPathSum(root, 22));  // Output: true


/*
    ⏱️ Time Complexity

        🔸 We traverse each node exactly once in the worst case.

        🔹 Let n = number of nodes in the tree.

        👉 So, Time Complexity = O(n)


    💾 Space Complexity

        🔸 The space is determined by the recursion stack.
        
        🔹 In the worst case (completely unbalanced tree), the recursion stack depth is n → O(n).

        🔸 In the best case (balanced tree), the recursion stack depth is log n → O(log n).

        👉 So, overall: Space Complexity = O(h), where h = tree height (worst case O(n), best case O(log n))

        In the worst case: O(n)
*/