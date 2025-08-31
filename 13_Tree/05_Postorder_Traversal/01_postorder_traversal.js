/*
    Binary Tree Postorder Traversal      Leetcode Problem - 145
    <------------------------------>     <--------------------->

    Given the root of a binary tree, return the postorder traversal of its nodes' values.

    🔁 Example 1:

        🔸 Input: root = [1, null, 2, 3],  Output: [3, 2, 1]

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9],  Output: [4, 6, 7, 5, 2, 9, 8, 3, 1]

    🔁 Example 3:

        🔸 Input: root = [],  Output: []

    🔁 Example 4:

        🔸 Input: root = [1],  Output: [1]
*/


/*
    ✅ Postorder Execution Order
    <--------------------------->

    👉 Postorder = Left → Right → Root
*/

/*
    🔁 Step 1 – The Tree Structure

        1
       / \
      2   3
     / \    \
    4   5    8
       / \   /
      6   7 9


    🔁 Step 2 – Postorder Traversal Rule

        Postorder = Left → Right → Root


    🔁 Step 3 – Dry Run (step by step)

        🔸 Start at 1

            🔹 go left → 2

        🔸 At 2:

            🔹 go left → 4

                🔸 left = null → return
                🔸 right = null → return
                🔸 push 4 ✅ → ans = [4]

            🔹 back to 2
            🔹 go right → 5

        🔸 At 5:

            🔹 go left → 6

                🔸 left = null → return
                🔸 right = null → return
                🔸 push 6 ✅ → ans = [4, 6]

            🔹 back to 5
            🔹 go right → 7

                🔸 left = null → return
                🔸 right = null → return
                🔸 push 7 ✅ → ans = [4, 6, 7]

            🔹 back to 5 → push 5 ✅ → ans = [4, 6, 7, 5]

            🔹 back to 2 → push 2 ✅ → ans = [4, 6, 7, 5, 2]

            🔹 Back to 1: 🔸 go right → 3

        🔸 At 3:

            🔹 left = null → return
            🔹 go right → 8

        🔸 At 8:

            🔹 go left → 9

                🔸 left = null → return
                🔸 right = null → return
                🔸 push 9 ✅ → ans = [4, 6, 7, 5, 2, 9]


                🔹 back to 8 → push 8 ✅ → ans = [4, 6, 7, 5, 2, 9, 8]

                🔹 back to 3 → push 3 ✅ → ans = [4, 6, 7, 5, 2, 9, 8, 3]


            🔹 Back to 1 → push 1 ✅ → ans = [4, 6, 7, 5, 2, 9, 8, 3, 1]

    ✅ Final Answer: [4, 6, 7, 5, 2, 9, 8, 3, 1]
*/

const postorderTraversal = (root) => {
    const ans = [];

    const traversal = (curr) => {
        if (!curr) return;     /* base case: stop if node is null. */
        traversal(curr.left);  /* Recursively Process Left SubTree. */
        traversal(curr.right); /* Recursively Process Reft SubTree. */
        ans.push(curr.val);    /* Store Root Node */
    };
    traversal(root);

    return ans;
};
console.log(postorderTraversal([1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]));




/*<-------------------------------------------- Postorder Traversal  -------------------------------------------->*/

/* Node structure for the binary tree */
class Node {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

/* Postorder Traversal (Left -> Right -> Root) */
const postOrderTraversal = (root) => {
    const ans = [];

    const traversal = (curr) => {
        if (!curr) return;     /* base case: stop if node is null. */
        traversal(curr.left);  /* Recursively Process Left SubTree. */
        traversal(curr.right); /* Recursively Process Reft SubTree. */
        ans.push(curr.data);   /* Visit Root Node. */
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

const result = postOrderTraversal(root);
console.log(result); // Output: [4, 6, 7, 5, 2, 9, 8, 3, 1]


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
