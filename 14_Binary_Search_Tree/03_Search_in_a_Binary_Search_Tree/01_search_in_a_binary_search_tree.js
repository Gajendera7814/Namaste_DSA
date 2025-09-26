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

    🔁 1. Call searchBST(root, 70) →

        🔸 ans = null initially.
        🔸 traversal(root) is called with curr = 50.

    🔁 2. At Node 50

        🔹 curr.val = 50, val = 70.
        🔹 50 !== 70 → go to else.
        🔹 50 < 70 → search in right subtree → traversal(curr.right) where curr.right = 60.

    🔁 3. At Node 60

        🔸 curr.val = 60, val = 70.
        🔸 60 !== 70 → go to else.
        🔸 60 < 70 → search in right subtree → traversal(curr.right) where curr.right = 70.

    🔁 4. At Node 70

        🔹 curr.val = 70, val = 70.
        🔹 Condition curr.val === val is true → set ans = curr.

    🔁 5. Recursion unwinds → returns back through previous calls → finally searchBST returns ans.

        🔸 Final Result ans:

        👉 TreeNode {
                val: 70,
                left: TreeNode { val: 65, left: null, right: null },
                right: TreeNode { val: 80, left: null, right: null }
            }

    ✅ So the function correctly returns the subtree rooted at 70:

          70
         /  \
        65   80
*/

/*<--------------------------------------- 👉 Note: Using Top Down Approach --------------------------------------->*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const searchBST = (root, val) => {
    let ans = null;

    const traversal = (curr) => {
        /* Base Case, if node is null. */
        if (!curr) return;

        if (curr.val === val) {
            ans = curr; /* Found the value. */
        } else {
            if (curr.val < val) {
                curr.right && traversal(curr.right); /* Search in Right SubTree. */
            } else {
                curr.left && traversal(curr.left);   /* Search in Lefteft SubTree. */
            }
        }
    };
    traversal(root);
    return ans;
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

        🔸 At each step, we compare val with the current node’s value.
        🔹 Based on BST property, we only go left or right (never both).
        🔸 In the worst case, we may travel from root → leaf.

        So,

        🔹 Best case: O(1) (if the root itself matches val).
        🔸 Worst case: O(h), where h = height of the tree.

            🔹 For a balanced BST: h = log n → O(log n).
            🔹 For a skewed BST (like a linked list): h = n → O(n).

        👉 Time Complexity: O(h) → O(log n) for balanced BST, O(n) for skewed BST.


    💾 Space Complexity

        🔸 We are using recursion, so the call stack depends on tree height h.
        🔸 No extra data structures used (just ans variable).

        So,

        👉 Space Complexity: O(h) → O(log n) for balanced BST, O(n) for skewed BST
*/