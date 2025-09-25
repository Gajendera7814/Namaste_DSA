/*
    📌 Validate Binary Search Tree     Leetcode Problem - 98
    <----------------------------->    <-------------------->

    Given the root of a binary tree, determine if it is a valid binary search tree (BST).

    🔸 A valid BST is defined as follows:

        🔹 The left subtree of a node contains only nodes with keys strictly less than the node's key.
        🔹 The right subtree of a node contains only nodes with keys strictly greater than the node's key.
        🔹 Both the left and right subtrees must also be binary search trees.

    🔁 Example 1:

        🔸 Input: root = [2, 1, 3],  Output: true

    🔁 Example 2:

        🔸 Input: root = [5, 1, 4, null, null, 3, 6],  Output: false
        🔹 Explanation: The root node's value is 5 but its right child's value is 4.
*/

var isvalidBST = function(root) {
    /* Recursive helper function to check BST property. */
    const isBST = (curr, lowerBound, higherBound) => {
        /* Base case: if node is null, it's a valid BST by definition. */
        if (!curr) return true;

        /* Check if current node value is within valid range. */
        if (lowerBound != null && curr.val <= lowerBound) {
            return false; /* violates the BST property. */
        }

        if (higherBound != null && curr.val >= higherBound) {
            return false; /* violates the BST property. */
        }

        /* Recursively check left subtree (all values < curr.val). */
        let isLeftBST = isBST(curr.left, lowerBound, curr.val);

        /* Recursively check right subtree (all values > curr.val). */
        let isRightBST = isBST(curr.right, curr.val, higherBound);

        /* Return true only if both left and right subtrees are valid BSTs. */
        return isLeftBST && isRightBST;
    }

    /* Call helper starting with full range (no bounds initially). */
    return isBST(root, null, null);
};



/*<-------------------------------------- Write in optimize ways -------------------------------------->*/

/*
    👉 if (lowerBound != null && curr.val <= lowerBound) {
            return false;
        }

    👉 if (higherBound != null && curr.val >= higherBound) {
            return false;
        }

    ✅ OR

    👉 if ((lowerBound != null && curr.val <= lowerBound) || (higherBound != null && curr.val >= higherBound)) {
            return false;
        }
*/

/*
    ✅ Full Tree Construction (from your notes):

             50
           /    \
         30      70
        /  \    /  \
      20   40  60   80
     / \   / \ / \   / \
   15 25 35 45 55 65 75 85


    🔎 Dry Run of isValidBST(root):

    🔁 1. Start at root = 50, (lowerBound = null, higherBound = null)

        🔸 Pass ✅ (no bounds violated).
        🔸 Check left subtree (lower = null, high = 50)
        🔸 Check right subtree (low = 50, high = null)

    🔁 2. Left subtree: node = 30, (null, 50)

        🔸 Pass ✅ (30 < 50).

        🔸 Left subtree (null, 30)

        🔸 Right subtree (30, 50)

        🔸 Left = 20 (null, 30) → Pass (20 < 30)

            🔹 Left = 15 (null, 20) → Pass ✅
            🔹 Right = 25 (20, 30) → Pass ✅

        🔸 Right = 40 (30, 50) → Pass ✅

            🔹 Left = 35 (30, 40) → Pass ✅
            🔹 Right = 45 (40, 50) → Pass ✅

    🔁 3. Right subtree: node = 70, (50, null)

        🔸 Pass ✅ (70 > 50).

        🔸 Left subtree (50, 70)

        🔸 Right subtree (70, null)

        🔸 Left = 60 (50, 70) → Pass ✅

            🔹 Left = 55 (50, 60) → Pass ✅
            🔹 Right = 65 (60, 70) → Pass ✅

        🔸 Right = 80 (70, null) → Pass ✅

            🔹 Left = 75 (70, 80) → Pass ✅
            🔹 Right = 85 (80, null) → Pass ✅

    👉 Final Result: All nodes satisfy the BST property, so the function returns: true
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const isValidBST = (curr, lowerBound = null, higherBound = null) => {
    /* Base case: if the current node is null, it's valid (empty subtree is always a BST). */
    if (!curr) return true;

    /*
        📌 Check if current node value violates the BST property:
        🔹 1. If there's a lower bound, current value must be greater than it.
        🔹 2. If there's a higher bound, current value must be less than it.
    */
    if ((lowerBound != null && curr.val <= lowerBound) || 
        (higherBound != null && curr.val >= higherBound)) {
        return false;
    }

    /* Recursively check the left subtree: All nodes in the left subtree must be < current node value. */
    let isLeftBST = isValidBST(curr.left, lowerBound, curr.val);

    /* Recursively check the right subtree: All nodes in the right subtree must be > current node value. */
    let isRightBST = isValidBST(curr.right, curr.val, higherBound);

    /* The current tree is a valid BST only if both left and right subtrees are valid. */
    return isLeftBST && isRightBST;
};

/*
    🌳 Tree Structure:

             50
           /    \
         30      70
        /  \    /  \
      20   40  60   80
     / \   / \ / \   / \
   15 25 35 45 55 65 75 85

*/

const root = new TreeNode(50);
root.left = new TreeNode(30);
root.right = new TreeNode(70);

root.left.left = new TreeNode(20);
root.left.right = new TreeNode(40);
root.right.left = new TreeNode(60);
root.right.right = new TreeNode(80);

root.left.left.left = new TreeNode(15);
root.left.left.right = new TreeNode(25);
root.left.right.left = new TreeNode(35);
root.left.right.right = new TreeNode(45);

root.right.left.left = new TreeNode(55);
root.right.left.right = new TreeNode(65);
root.right.right.left = new TreeNode(75);
root.right.right.right = new TreeNode(85);

console.log(isValidBST(root)); // Expected output: true


/*
    ⏱️ Time Complexity

        🔸 Each node is visited once.
        🔸 At each node:

            🔹 We do constant work (comparison with lowerBound and higherBound).
            🔹 Then recursively check left and right subtrees.

        So, total time complexity = proportional to the number of nodes n.

        👉 Time Complexity = O(n)

    💾 Space Complexity

        🔸 The recursion depth depends on the height of the tree (h).
        🔸 No extra data structures (besides recursion stack) are used.

        So,

        🔹 Best case (balanced tree): Height h = log n → O(log n).
        🔹 Worst case (skewed tree, like a linked list): Height h = n → O(n).

        👉 Space Complexity = O(h) → O(log n) for balanced, O(n) for skewed.
*/