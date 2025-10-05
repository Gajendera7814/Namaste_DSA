/*
    📌 Minimum Distance Between BST Nodes      Leetcode Problem - 783
    <------------------------------------>     <--------------------->

    Given the root of a Binary Search Tree (BST), return the minimum difference between the values of any two 
    different nodes in the tree.

    🔁 Example 1:

        🔸 Input: root = [4, 2, 6, 1, 3],  Output: 1

    🔁 Example 2:

        🔸 Input: root = [1, 0, 48, null, null, 12, 49],  Output: 1
*/


/*
    🔎 root = [4, 2, 6, 1, 3]

    🔹 The tree looks like this:

        4
       / \
      2   6
     / \
    1   3

    ✅ Initialization

        🔸 prev = null
        🔸 minDiff = Infinity

        👉 We start with the root node (4) and call inorder(root).


    🔁 Step-by-step traversal (Inorder: Left → Node → Right)


    1️⃣ Visit node 4 → go to its left child (2)

        inorder(2)
        → again go left to inorder(1)
        

    2️⃣ Visit node 1

        🔸 inorder(1.left) → null → return
        🔸 Process node 1

        Since prev = null,
        → no difference calculated.
        → set prev = 1

        👉 inorder(1.right) → null → return

        ✅ Traversal so far: [1]


    3️⃣ Back to node 2

        🔸 Now process node 2
        🔸 prev = 1

        → minDiff = Math.min(Infinity, 2 - 1)
        → minDiff = 1
        → update prev = 2

        👉 Now go right → inorder(3)

        ✅ Traversal so far: [1, 2]


    4️⃣ Visit node 3

        🔹 Left child = null → return
        🔹 Process node 3
        🔹 prev = 2

        → minDiff = Math.min(1, 3 - 2)
        → minDiff = 1 (unchanged)
        → update prev = 3

        👉 Right child = null → return

        ✅ Traversal so far: [1, 2, 3]


    5️⃣ Back to root (4)

        🔸 Left done → process 4
        🔸 prev = 3

        → minDiff = Math.min(1, 4 - 3)
        → minDiff = 1 (unchanged)
        → update prev = 4

        👉 Now go right → inorder(6)

        ✅ Traversal so far: [1, 2, 3, 4]


    6️⃣ Visit node 6

        🔹 Left = null → return
        🔹 Process node 6
        🔹 prev = 4

        → minDiff = Math.min(1, 6 - 4)
        → minDiff = 1 (unchanged)

        👉 Right = null → return

        ✅ Traversal so far: [1, 2, 3, 4, 6]


    🏁 End of traversal

        👉 Final values:

            🔸 minDiff = 1
            🔸 prev = 6
        
        ✅ Output: 1
    

    🔍 Summary of node visits

        | Step | Current Node | prev | node.val - prev | minDiff |
        |------|--------------|------|-----------------|---------|
        | 1    | 1            | null | -               |    ∞    |
        | 2    | 2            | 1    | 1               |    1    |
        | 3    | 3            | 2    | 1               |    1    |
        | 4    | 4            | 3    | 1               |    1    |
        | 5    | 6            | 4    | 2               |    1    |

    ✅ Final Answer = 1
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const minDiffInBST = (root) => {
    let prev = null;           /* To keep track of the previous node's value during inorder traversal. */
    let minDiff = Infinity;    /* Initialize with a large value. */

    /* Inorder traversal gives sorted order of BST nodes. */
    const inorder = (node) => {
        if (!node) return;

        inorder(node.left); /* Visit left subtree. */

        /* Compare current node with previous node to find minimum difference. */
        if (prev !== null) {
            minDiff = Math.min(minDiff, node.val - prev);
        }
        prev = node.val;     /* Update previous node value. */

        inorder(node.right); /* Visit right subtree. */
    };

    inorder(root);
    return minDiff;
};

/*
    🌳 BST Structure for Input: [4, 2, 6, 1, 3]

        4
       / \
      2   6
     / \
    1   3

*/

const root = new TreeNode(4);
root.left = new TreeNode(2);
root.right = new TreeNode(6);
root.left.left = new TreeNode(1);
root.left.right = new TreeNode(3);

console.log(minDiffInBST(root)); // Output: 1

/*
    ⏱️ Time Complexity

        🔹 Key idea: You are doing a single inorder traversal of the entire BST.

        🔸 Inorder traversal:

            🔹 Each node is visited exactly once.
            🔹 Each visit does O(1) work (comparing and updating variables).

        👉 Time Complexity = O(n), where n = number of nodes in the BST.

    💾 Space Complexity

        🔸 Reasoning: Space is mainly used by the recursion stack during the inorder traversal.

        🔸 In the worst case, the BST is skewed (like a linked list):

            🔹 Recursion depth = n
            🔹 Space = O(n)

        🔸 In the best case, the BST is perfectly balanced:

            🔹 Recursion depth = height of tree = log(n)
            🔹 Space = O(log n)

        👉 Space Complexity = O(h), where h = height of the tree

            🔸 Worst case: O(n)
            🔸 Average case: O(log n)
*/