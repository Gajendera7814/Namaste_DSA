/*
    Invert Binary Tree     Leetcode Problem - 226
    <----------------->    <--------------------->

    Given the root of a binary tree, invert the tree, and return its root.

    🔁 Example 1:

        🔸 Input: root = [4, 2, 7, 1, 3, 6, 9],  Output: [4, 7, 2, 9, 6, 3, 1]

    🔁 Example 2:

        🔸 Input: root = [2, 1, 3],  Output: [2, 3, 1]

    🔁 Example 3:

        🔸 Input: root = [],  Output: []
*/

/*
    ✅ Input: [4, 2, 7, 1, 3, 6, 9]

    ✅ Initial Tree Structure: We can visualize the input tree as a binary tree:

        4
      /   \
     2     7
    / \   / \
   1   3 6   9


    🔁 Step 1: Call invertTree(root) → root.val = 4

        🔸 Swap root.left and root.right

            🔸 Before swap:

                🔹 root.left.val = 2
                🔹 root.right.val = 7

            🔸 After swap:

                🔹 root.left.val = 7
                🔹 root.right.val = 2

        🔸 Recurse:

            🔹 invertTree(root.left) → now at node with value 7
            🔹 invertTree(root.right) → now at node with value 2


    🔁 Step 2: invertTree(root.left) → root.val = 7

        🔸 Swap root.left and root.right

            🔸 Before swap:

                🔹 root.left.val = 6
                🔹 root.right.val = 9

            🔸 After swap:

                🔹 root.left.val = 9
                🔹 root.right.val = 6

        🔸 Recurse:

            🔹 invertTree(root.left) → now at node 9
            🔹 invertTree(root.right) → now at node 6


    🔁 Step 3: invertTree(root.left) → root.val = 9

        🔹 Both root.left and root.right are null
        🔹 Swap has no effect
        🔹 Recurse:

            🔸 invertTree(null) → returns null
            🔸 invertTree(null) → returns null
                
            👉 Return node 9.


    🔁 Step 4: invertTree(root.right) → root.val = 6

        🔹 Both root.left and root.right are null
        🔹 Swap has no effect
        🔹 Recurse:

            🔸 invertTree(null) → returns null
            🔸 invertTree(null) → returns null
            
            👉 Return node 6.


    🔁 Step 5: invertTree(root.right) → root.val = 2

        🔸 Swap root.left and root.right

            🔸 Before swap:

                🔹 root.left.val = 1
                🔹 root.right.val = 3

            🔸 After swap:

                🔹 root.left.val = 3
                🔹 root.right.val = 1

        🔸 Recurse:

            🔹 invertTree(root.left) → now at node 3
            🔹 invertTree(root.right) → now at node 1


    🔁 Step 6: invertTree(root.left) → root.val = 3

        🔹 Both root.left and root.right are null
        🔹 Swap has no effect
        🔹 Recurse:

            🔸 invertTree(null) → returns null
            🔸 invertTree(null) → returns null
            
            👉 Return node 3.


    🔁 Step 7: invertTree(root.right) → root.val = 1

        🔹 Both root.left and root.right are null
        🔹 Swap has no effect
        🔹 Recurse:

            🔸 invertTree(null) → returns null
            🔸 invertTree(null) → returns null
            
            👉 Return node 1.

    ✅ Final Inverted Tree Structure

    After all steps, the inverted tree looks like this:

        4
      /   \
     7     2
    / \   / \
   9   6 3   1
*/

const invertTree = (root) => {
    if (!root) return null;

    let temp = root.left;
    root.left = root.right;
    root.right = temp;

    invertTree(root.left);
    invertTree(root.right);

    return root;
};

/*
    ⏱️ Time Complexity

        🔸 For each node in the tree:

            🔹 We do a constant-time operation: swap the left and right child.
            🔹 Then we recursively call the function on left and right subtrees.

        🔸 Let n = number of nodes in the tree.

        🔸 Every node is visited exactly once.

        👉 Therefore, the total time complexity is: O(n)


    💾 Space Complexity

        🔸 The space complexity is mainly from the recursion stack.
            
        🔸 In the best case (balanced tree), the recursion stack depth is O(log n).

        🔸 In the worst case (completely unbalanced tree, e.g., a linked list), the recursion stack depth is O(n).

        👉 Therefore, space complexity is: O(h), where h = height of the tree
*/