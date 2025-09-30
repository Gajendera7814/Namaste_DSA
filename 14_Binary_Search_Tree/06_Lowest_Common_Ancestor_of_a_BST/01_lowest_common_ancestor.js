/*
    📌 Lowest Common Ancestor of a Binary Search Tree      Leetcode Problem - 235
    <------------------------------------------------>     <--------------------->

    Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.

    The Lowest Common Ancestor (or LCA) is the lowest node in the tree that has both n1 and n2 as descendants. 
    In other words, the LCA of n1 and n2 is the shared ancestor of n1 and n2 that is located farthest from the root.

    🔁 Example 1:

        🔸 Input: root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 8
        🔹 Output: 6

        👉 Explanation: The LCA of nodes 2 and 8 is 6.


    🔁 Example 2:

        🔸 Input: root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 4
        🔹 Output: 2

        👉 Explanation: The LCA of nodes 2 and 4 is 2, since a node can be a descendant of itself according to the LCA definition.

    🔁 Example 3:

        🔸 Input: root = [2, 1], p = 2, q = 1
        🔹 Output: 2
*/

/*<----------------------------------------- 👉 Note: Using Bottom Up Approach ----------------------------------------->*/

/*
    🌳 BST Structure for Input: root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 8

          6
        /   \
       2     8
      / \   / \
     0   4 7   9
        / \
       3   5

    🔸 p = 2 (left child of 6)
    🔸 q = 8 (right child of 6)
    🔸 LCA = 6 (root)


    ✅ Dry Run of lowestCommonAncestor(root, p, q)

    🔁 1. Start at root = 6

        🔹 Check: p.val = 2, q.val = 8
        🔹 Condition 1: p.val < root.val && q.val < root.val → 2 < 6 && 8 < 6 → false
        🔹 Condition 2: p.val > root.val && q.val > root.val → 2 > 6 && 8 > 6 → false
        🔹 Else: root is LCA → return 6

        ✅ Result: LCA is 6


    🔁 If we tried p = 2 and q = 4 instead:

    1. Start at root = 6

        🔸 p = 2, q = 4
        🔸 Both < 6 → go left subtree → call lowestCommonAncestor(root.left, p, q)

    2. Now root = 2

        🔹 p = 2, q = 4
        🔹 p < root && q < root → 2 < 2 && 4 < 2 → false
        🔹 p > root && q > root → 2 > 2 && 4 > 2 → false
        🔹 Else → root = 2 is LCA ✅
*/


class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const lowestCommonAncestor = (root, p, q) => {
    /* If both p and q are smaller than root, LCA lies in left subtree. */
    if (p.val < root.val && q.val < root.val) {
        return lowestCommonAncestor(root.left, p, q);
    }

    /* If both p and q are greater than root, LCA lies in right subtree. */
    else if (p.val > root.val && q.val > root.val) {
        return lowestCommonAncestor(root.right, p, q);
    }

    /* Otherwise, root is the LCA. */
    else {
        return root;
    }
};

/*
    🌳 BST Structure for Input: root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 8

          6
        /   \
       2     8
      / \   / \
     0   4 7   9
        / \
       3   5
    
*/

const root = new TreeNode(6);
root.left = new TreeNode(2);
root.right = new TreeNode(8);
root.left.left = new TreeNode(0);
root.left.right = new TreeNode(4);
root.right.left = new TreeNode(7);
root.right.right = new TreeNode(9);
root.left.right.left = new TreeNode(3);
root.left.right.right = new TreeNode(5);

/* Nodes for which we want to find LCA */
const p = root.left;       /* Node with value 2 */
const q = root.right;      /* Node with value 8 */

const lca = lowestCommonAncestor(root, p, q);
console.log("Lowest Common Ancestor:", lca.val); // Output: 6


/*
    ⏱️ Time Complexity

        🔸 1. In a BST, at each step we move either left or right, never both.

        🔸 2. So in the worst case, we traverse the height of the tree.

        🔸 Let h = height of the BST

            🔹 Best case: The root itself is LCA → O(1)
            🔹 Worst case: p and q are at the deepest level in opposite branches → O(h)
            
        🔸 Height of BST (h):

            🔹 Balanced BST → h = log(n) → O(log n)
            🔹 Skewed BST (all nodes in a line) → h = n → O(n)

        👉 Time Complexity: O(h) → O(log n) for balanced BST, O(n) worst case


    💾 Space Complexity

        🔸 1. Recursive calls create a call stack.

        🔸 Maximum recursion depth = height of tree = h

        👉 Space Complexity (due to recursion): O(h)

        🔹 Balanced BST → O(log n)
        🔹 Skewed BST → O(n)
*/