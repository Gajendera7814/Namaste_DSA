/*
    Binary Tree Inorder Traversal     Leetcode Problem - 94
    <--------------------------->     <--------------------->

    Given the root of a binary tree, return the inorder traversal of its nodes' values.

    🔁 Example 1:

        🔸 Input: root = [1, null, 2, 3],  Output: [1, 3, 2]

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]
           Output: [4, 2, 6, 5, 7, 1, 3, 9, 8]

    🔁 Example 3:

        🔸 Input: root = [],  Output: []

    🔁 Example 4:

        🔸 Input: root = [1],  Output: [1]
*/

/*
    ✅ Inorder Execution Order
    <------------------------->

    👉 Left Node --→ Root Node --→ Right Node
*/

/*
    🎯 Input: root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]
    
    🔁 Step 1 – Build the tree from the array (level order)

            1
          /   \
         2     3
        / \     \
       4   5     8
          / \   /
         6   7 9


    🔁 Step 2 – Inorder Traversal (Left → Root → Right)

        1. Start at root = 1

            🔸 go left → 2

        2. At 2

            🔸 go left → 4

        3. At 4

            🔸 left = null → return
            🔹 push 4
            🔸 right = null → return
                ✅ so far ans: [4]

        4. Back to 2

            🔸 push 2 → ✅ ans: [4, 2]
            🔹 go right → 5

        5. At 5

            🔸 go left → 6

                🔸 left = null → return
                🔹 push 6
                🔸 right = null → return
                ✅ ans: [4, 2, 6]

            🔸 push 5 → ✅ ans: [4, 2, 6, 5]

            🔸 go right → 7

                🔹 push 7 → ✅ ans: [4, 2, 6, 5, 7]

        6. Back to 1

            🔸 push 1 → ✅ ans: [4, 2, 6, 5, 7, 1]
            🔹 go right → 3

        7. At 3

            🔸 left = null → return
            🔹 push 3 → ✅ ans: [4, 2, 6, 5, 7, 1, 3]
            🔸 go right → 8

        8. At 8

            🔸 go left → 9

                🔹 push 9 → ✅ [4, 2, 6, 5, 7, 1, 3, 9]

            🔸 push 8 → ✅ [4, 2, 6, 5, 7, 1, 3, 9, 8]

    ✅ Final Output: [4, 2, 6, 5, 7, 1, 3, 9, 8]
*/

/* Node structure for the binary tree */
class Node {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

/* Preorder Traversal (Left -> Root -> Right) */
const inorderTraversal = (root) => {
    const ans = [];

    const traversal = (curr) => {
        if (!curr) return;     // base case --→ OR --→ if(curr === null || curr === undefined) return;
        traversal(curr.left);  // left subtree
        ans.push(curr.data);   // root node --→ On leetcode platform curr.data --→ curr.val
        traversal(curr.right); // right subtree
    };

    traversal(root);
    return ans;
};

/* Manually creating the sample binary tree
        1
       / \
      2   3
     / \    \
    4   5    8
       / \   /
      6   7 9
*/

const root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);

root.left.left = new Node(4);
root.left.right = new Node(5);

root.right.right = new Node(8);

root.left.right.left = new Node(6);
root.left.right.right = new Node(7);

root.right.right.left = new Node(9);

const result = inorderTraversal(root);
console.log(result); // Output: [4, 2, 6, 5, 7, 1, 3, 9, 8]


/*
    ⏱️ Time Complexity

        🔸 Each node is visited exactly once.
        🔸 At each visit, we do:

            🔹 A constant-time operation ans.push(curr.val) → O(1)
            🔹 Two recursive calls (but across the whole run, each pointer is traversed once).

        🔸 So total operations = proportional to number of nodes n.

        👉 Time Complexity = O(n)

    💾 Space Complexity

        There are two contributors:

            1. Output array (ans)

                🔸 Stores all n node values → O(n)

            2. Recursion call stack

                🔸 In the worst case (a skewed tree → like a linked list), the recursion depth = O(n)
                🔸 In the best/average case (balanced tree), depth = O(log n)

        So total auxiliary space =
        👉 O(n) worst case,
        👉 O(log n) average case
*/