/*
    Populating Next Right Pointers in Each Node     Leetcode Problem - 116
    <------------------------------------------>    <--------------------->

    You are given a perfect binary tree where all leaves are on the same level, and every parent has two children. 
    The binary tree has the following definition:

        struct Node {
            int val;
            Node *left;
            Node *right;
            Node *next;
        }

    🔸 Populate each next pointer to point to its next right node. If there is no next right node, the next pointer 
       should be set to NULL.

    ✅ Initially, all next pointers are set to NULL.

    🔁 Example 1:

        🔸 Input: root = [1, 2, 3, 4, 5, 6, 7],  Output: [1, #, 2, 3, #, 4, 5, 6, 7, #]
        🔹 Explanation: Given the above perfect binary tree (Figure A), your function should populate each next pointer to point to its next right node, just like in Figure B. The serialized output is in level order as connected by the next pointers, with '#' signifying the end of each level.
    
    🔁 Example 2:

        🔸 Input: root = [],  Output: []
*/

/*
    🎯 Approach
    <----------->

    🔸 Use DFS (Depth-First Search) to connect nodes.

    🔸 For each node:

        🔹 Set left.next = right.

    🔸 If next exists, connect right.next = next.left.

    🔹 Recursively repeat for left and right children.
*/


/*
    ✅ Let’s make a tree diagram for: root = [1, 2, 3, 4, 5, 6, 7]

    🌳 Tree Structure (Before connecting next)

            1 -> null
         /     \
       2         3 -> null
     /   \     /   \
    4     5   6     7 -> null


    🔸 Each node has a .next pointer (initially null).
    🔸 Our goal: connect nodes at the same level.


    🔄 Step 1: Start with root = 1

        🔸 curr = 1
        🔹 curr.left = 2, curr.right = 3
        🔸 Connect: 2.next = 3
        🔹 curr.right.next is not connected because curr.next is null.

        ✅ Connections so far:

            1 -> null
            2 -> 3 -> null


    🔄 Step 2: Go left → curr = 2

        🔹 curr.left = 4, curr.right = 5
        🔸 Connect: 4.next = 5
        🔹 curr.right.next = curr.next.left → 5.next = 6 (since curr.next = 3).

        ✅ Connections so far: 4 -> 5 -> 6


    🔄 Step 3: Go left → curr = 4

        🔸 Leaf node, no children → nothing to connect.


    🔄 Step 4: Go right → curr = 5

        🔹 Leaf node, no children → nothing to connect.


    🔄 Step 5: Backtrack and move right → curr = 3

        🔸 curr.left = 6, curr.right = 7
        🔸 Connect: 6.next = 7
        🔸 curr.right.next is null because curr.next = null.

        ✅ Connections so far: 6 -> 7 -> null


    🔄 Step 6: Traverse left child of 3 → curr = 6

        🔹 Leaf node → nothing to connect.

    🔄 Step 7: Traverse right child of 3 → curr = 7

        🔸 Leaf node → nothing to connect.


    🌳 Final Tree with .next pointers

            1 -> null
         /     \
       2   ->   3 -> null
     /   \     /   \
    4 ->  5 -> 6 -> 7 -> null


    ✅ Level Order with Next Pointers

    Output: [1, "#", 2, 3, "#", 4, 5, 6, 7, "#"]
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
        this.next = null;
    }
};

const connect = (root) => {
    if (!root) return root;

    const traversal = (curr) => {
        if (curr.left) {
            /* Connect left child's next to right child. */
            curr.left.next = curr.right;
        }

        if (curr.right && curr.next) {
            /* Connect right child's next to curr's next left child. */
            curr.right.next = curr.next.left;
        }

        /* Recurse for children. */
        if (curr.left) traversal(curr.left);
        if (curr.right) traversal(curr.right);
    };

    traversal(root);
    return root;
};

/* Build the tree: root = [1, 2, 3, 4, 5, 6, 7] */

/*
    🌳 Tree Structure:

            1 -> null
         /     \
       2         3 -> null
     /   \     /   \
    4     5   6     7 -> null
*/

const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.left = new TreeNode(6);
root.right.right = new TreeNode(7);

console.log(connect(root));

/*
    ⏱️ Time Complexity

        Let n is the number of nodes in the tree.

        🔸 Each node is visited exactly once in the recursive traversal.

        🔸 At every node, we do O(1) work (connecting next pointers).

        🔸 Total = O(n), where n = number of nodes in the tree.

        👉 So overall, the time complexity is: O(n)


    💾 Space Complexity

        There are no extra data structures used except recursion stack.

        🔸 In a perfect binary tree, the height = log₂(n) (balanced).
   
        🔸 The recursion depth = height of tree = O(log n).

        🔸 If the tree were skewed (not balanced), recursion depth could go up to O(n).

            ✅ Space Complexity (average/balanced tree) = O(log n)
            ✅ Space Complexity (worst case/skewed tree) = O(n)

        👉 So, Space Complexity: O(log n) (for a perfect binary tree)
*/