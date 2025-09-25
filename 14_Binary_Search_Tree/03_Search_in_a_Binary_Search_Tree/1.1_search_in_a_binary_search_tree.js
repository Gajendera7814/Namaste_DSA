/*
    📌 Search in a Binary Search Tree     Leetcode Problem - 700
    <-------------------------------->    <--------------------->

    You are given the root of a binary search tree (BST) and an integer val.

    Find the node in the BST that the node's value equals val and return the subtree rooted with that node. 
    If such a node does not exist, return null.

    🔁 Example 1:

        🔸 Input: root = [4, 2, 7, 1, 3], val = 2
        🔹 Output: [2, 1, 3]

    🔁 Example 2:

        🔸 Input: root = [4, 2, 7, 1, 3], val = 5
        🔹 Output: []
*/

/*<--------------------------------------- 👉 Note: Using Bottom Up Approach --------------------------------------->*/

/*
    ✅ Let’s dry run your code for searchBST(root, 70) step by step.

    🔎 Tree (for reference):

             50
           /    \
         20      60
        /  \    /  \
      10   30  55   70
           /        / \
          25       65  80


    🔸 We are searching for val = 70.

    🔁 1. Call 1: searchBST(root=50, val=70)

        🔸 Check: root.val === 70? → 50 !== 70.
        🔸 Compare: 50 < 70 → true → go right.
        🔸 Call searchBST(root=60, val=70).


    🔁 2. Call 2: searchBST(root=60, val=70)

        🔹 Check: root.val === 70? → 60 !== 70.
        🔹 Compare: 60 < 70 → true → go right.
        🔹 Call searchBST(root=70, val=70).


    🔁 3. Call 3: searchBST(root=70, val=70)

        🔸 Check: root.val === 70? → true.
        🔸 Return root (node 70).

    🔁 Final Returned Node:

        👉 TreeNode {
                val: 70,
                left: TreeNode { val: 65, left: null, right: null },
                right: TreeNode { val: 80, left: null, right: null }
            }

    🔁 Which corresponds to the subtree:

          70
         /  \
        65   80
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

/*
    if (!root) return root;

    if (root.val === val) return root;

    OR

    👉 Another ways: if (!root || root.val === val) return root;
*/

const searchBST = (root, val) => {
    if (!root || root.val === val) return root;

    return root.val < val ? searchBST(root.right, val) : searchBST(root.left, val);
};

/*
    🌳 Tree Structure (Binary Search Tree):

             50
           /    \
         20      60
        /  \    /  \
      10   30  55   70
           /        / \
          25       65  80
*/

const root = new TreeNode(50);

/* Left Subtree. */
root.left = new TreeNode(20);
root.left.left = new TreeNode(10);
root.left.right = new TreeNode(30);
root.left.right.left = new TreeNode(25);

/* Right Subtree. */
root.right = new TreeNode(60);
root.right.left = new TreeNode(55);
root.right.right = new TreeNode(70);
root.right.right.left = new TreeNode(65);
root.right.right.right = new TreeNode(80);

console.log(searchBST(root, 25)); /* Output: TreeNode { val: 25, left: null, right: null } */

console.log(searchBST(root, 70));
/*
    Output:

        TreeNode {
            val: 70,
            left: TreeNode { val: 65, left: null, right: null },
            right: TreeNode { val: 80, left: null, right: null }
        }
*/

/*
    ⏱️ Time Complexity

        🔸 Each recursive call moves down one level in the tree.
        🔹 In the worst case, we may go from the root to the deepest leaf → traversal length = height of tree h.
        🔸 At each node, only constant work (comparisons) is done.

        So,

        🔹 Best case: O(1) (root matches val).
        🔸 Worst case: O(h).

            🔹 Balanced BST: h = log n → O(log n)
            🔹 Skewed BST: h = n → O(n)

        👉 Time Complexity = O(h) → O(log n) (balanced), O(n) (skewed)


    💾 Space Complexity

        🔸 The recursion depth = height of the tree = h.
        🔸 No extra data structures (besides recursion stack).

        So,
            🔹 Balanced BST: O(log n)
            🔹 Skewed BST: O(n)

        👉 Space Complexity = O(h) → O(log n) (balanced), O(n) (skewed)
*/