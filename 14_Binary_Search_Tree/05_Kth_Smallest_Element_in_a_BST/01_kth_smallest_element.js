/*
    📌 Kth Smallest Element in a BST     Leetcode problem - 230
    <------------------------------->    <--------------------->

    Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all 
    the values of the nodes in the tree.


    🔁 Example 1:

        🔸 Input: root = [3, 1, 4, null, 2],  k = 1,  Output: 1

    🔁 Example 2:

        🔸 Input: root = [5, 3, 6, 2, 4, null, null, 1],  k = 3,  Output: 3
*/

/*
    🌳 BST Structure for Input

    🔸 Input: root = [5, 3, 6, 2, 4, null, null, 1]

    🔹 The tree looks like this:

          5
        /   \
       3     6
      / \
     2   4
    /
   1


    ✅ Dry Run for k = 3

        🔎 We are finding the 3rd smallest element in BST using inorder traversal (Left → Node → Right).

        🔸 Traversal Order: [1, 2, 3, 4, 5, 6]


    🔁 1. Start at root = 5

        🔸 Go left → move to node 3.

    🔁 2. At node = 3

        🔹 Go left → move to node 2.

    🔁 3. At node = 2

        🔸 Go left → move to node 1.

    🔁 4. At node = 1

        🔹 Left child = null, so visit this node.
        🔹 count = 1 → Not equal to k(3) → Continue.
        🔹 Right child = null → Backtrack.

    🔁 5. Backtrack to node = 2

        🔸 Visit this node.
        🔸 count = 2 → Not equal to k(3) → Continue.
        🔸 Right child = null → Backtrack.

    🔁 6. Backtrack to node = 3

        🔹 Visit this node.
        🔹 count = 3 ✅ → Found answer.
        🔹 ans = 3.


    ✅ Result

        👉 The 3rd smallest element = 3
        
        🔸 Output: 3
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const kthSmallest = (root, k) => {
    let count = 0;  /* counter for visited nodes. */
    let ans = null; /* store the kth smallest value.*/

    const inorderTraversal = (curr) => {
        /* Base Case: Stop if null or answer found. */
        if (!curr || ans !== null) return;

        /* Traverse Left subTree. */
        inorderTraversal(curr.left);

        /* Visit current node. */
        count++;
        
        /* Check if this is the kth node. */
        if (count === k) {
            ans = curr.val;
            return;
        }

        /* Traverse Right subTree. */
        inorderTraversal(curr.right);
    };

    inorderTraversal(root);
    return ans;
};

/*
    🌳 BST Structure for Input: root = [5, 3, 6, 2, 4, null, null, 1]

          5
        /   \
       3     6
      / \
     2   4
    /
   1

*/

const root = new TreeNode(5);
root.left = new TreeNode(3);
root.right = new TreeNode(6);
root.left.left = new TreeNode(2);
root.left.right = new TreeNode(4);
root.left.left.left = new TreeNode(1);

/* Example: Find 3rd smallest element */
const k = 3;
console.log(kthSmallest(root, k)); // Output: 3


/*
    ⏱️ Time Complexity

        🔸 We are performing an inorder traversal of the BST.
        🔹 In the worst case, we may need to traverse all nodes (when k is equal to the number of nodes).
        🔸 Visiting each node = O(1) work.
        🔹 For n nodes, traversal takes O(n).

        👉 Time Complexity = O(n) (worst case)
        ⚡ Optimized case: If k is small, traversal might stop early (e.g., if k = 1, we stop at the leftmost node).

            🔹 Best case = O(k).
            🔹 But generally, we report worst-case O(n).


    💾 Space Complexity

        🔸 Recursive inorder traversal uses the call stack.
        🔹 The recursion depth depends on the height of the BST (h).
        🔸 Worst case (skewed tree) → h = n → O(n) space.
        🔹 Best case (balanced BST) → h = log n → O(log n) space.

        👉 Space Complexity = O(h), Where h is the tree height.

            🔹 In worst case: O(n)
            🔹 In average/balanced case: O(log n)
*/