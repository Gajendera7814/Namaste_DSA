/*
    Binary Tree Preorder Traversal      Leetcode Problem - 144
    <----------------------------->     <--------------------->

    Given the root of a binary tree, return the preorder traversal of its nodes' values.

    🔁 Example 1:

        🔸 Input: root = [1, null, 2, 3],  Output: [1, 2, 3]

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9],  Output: [1, 2, 4, 5, 6, 7, 3, 8, 9]

    🔁 Example 3:

        🔸 Input: root = [],  Output: []

    🔁 Example 4:

        🔸 Input: root = [1],  Output: [1]
*/

/*
    🎯 Recursive Call Tree
    <--------------------->

    traversal(1)
    ├─ traversal(2)
    │   ├─ traversal(4)
    │   └─ traversal(5)
    │       ├─ traversal(6)
    │       └─ traversal(7)
    └─ traversal(3)
        └─ traversal(8)
        └─ traversal(9)
*/

/*
    ✅ Preorder Execution Order
    <-------------------------->

    👉 Root Node --→ Left Node --→ Right Node
*/

const preorderTraversal = (root) => {
    const ans = [];

    const traversal = (curr) => {
        if (!curr) return;
        ans.push(curr.val);    /* Store Root */
        traversal(curr.left);  /* Left Sub Tree */
        traversal(curr.right); /* Right Sub Tree */
    };
    traversal(root);

    return ans;
};
console.log(preorderTraversal([1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]));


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



/* Node structure for the binary tree */
class Node {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

/* Preorder Traversal (Root -> Left -> Right) */
const preOrderTraversal = (root) => {
    const ans = [];

    const traversal = (curr) => {
        if (!curr) return;     // base case
        ans.push(curr.data);   // visit node
        traversal(curr.left);  // left subtree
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

const result = preOrderTraversal(root);
console.log(result); // Output: [1, 2, 4, 5, 6, 7, 3, 8, 9]