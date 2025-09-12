/*
    Same Tree     Leetcode Problem - 100
    <-------->    <--------------------->

    Given the roots of two binary trees p and q, write a function to check if they are the same or not.

    Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.

    🔸 Example 1:

        Input: p = [1, 2, 3], q = [1, 2, 3]
        Output: true

    🔸 Example 2:

        Input: p = [1, 2], q = [1, null, 2]
        Output: false

    🔸 Example 3:

        Input: p = [1, 2, 1], q = [1, 1, 2]
        Output: false
*/

/*
    ✅ Given Trees

        🔹 tree1 = TreeNode(1, TreeNode(2), TreeNode(3));
        🔹 tree2 = TreeNode(1, TreeNode(2), TreeNode(3));


    Visually:

    Tree1 & Tree2:
       1
      / \
     2   3


    🔁 Step 1: Initial Call: 
    
        💾 isSameTree(tree1, tree2)

        🔸 p points to TreeNode(1), q points to TreeNode(1).
        🔸 Both are non-null → Continue.

        🔹 Comparison: p.val === q.val → 1 === 1 → true

        👉 Now, evaluate: isSameTree(p.left, q.left) && isSameTree(p.right, q.right)


    🔁 Step 2: Left Subtree Comparison

        💾 isSameTree(tree1.left, tree2.left)

            🔸 p points to TreeNode(2), q points to TreeNode(2).
            🔸 Both are non-null → Continue.

            🔹 Comparison: p.val === q.val → 2 === 2 → true

            👉 Evaluate: isSameTree(p.left, q.left) && isSameTree(p.right, q.right)


        🔁 Step 2.1: Left-Left Subtree Comparison

            💾 isSameTree(null, null)

            🔸 Both are null → Return true.


        🔁 Step 2.2: Left-Right Subtree Comparison

            💾 isSameTree(null, null)

            🔸 Both are null → Return true.


    🔁 Step 2 returns: true && true && true → true


    ✅ Step 3: Right Subtree Comparison

        💾 isSameTree(tree1.right, tree2.right)

            🔸 p points to TreeNode(3), q points to TreeNode(3).
            🔸 Both are non-null → Continue.

            👉 Comparison: p.val === q.val → 3 === 3 → true


        💾 Evaluate: isSameTree(p.left, q.left) && isSameTree(p.right, q.right)


        🔁 Step 3.1: Right-Left Subtree Comparison

            💾 isSameTree(null, null)

                🔹 Both are null → Return true.


        🔁 Step 3.2: Right-Right Subtree Comparison

            💾 isSameTree(null, null)

                🔹 Both are null → Return true.


    🔁 Step 3 returns: true && true && true → true

    
    ✅ Step 4: Final Return

        🔸 From Step 1: true (root) && true (left subtree) && true (right subtree) → true

    ✅ Final Output: true
*/

/*
    🎯 Recursive Diagram
    <------------------->

    isSameTree(1, 1)
    ├── isSameTree(2, 2)
    │   ├── isSameTree(null, null) → true
    │   └── isSameTree(null, null) → true
    ├── isSameTree(3, 3)
        ├── isSameTree(null, null) → true
        └── isSameTree(null, null) → true
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const isSameTree = (p, q) => {
    if (!p && !q) return true;

    if (!p || !q) return false;

    return p.val === q.val && isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
};

const tree1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
const tree2 = new TreeNode(1, new TreeNode(2), new TreeNode(3));

console.log(isSameTree(tree1, tree2)); 