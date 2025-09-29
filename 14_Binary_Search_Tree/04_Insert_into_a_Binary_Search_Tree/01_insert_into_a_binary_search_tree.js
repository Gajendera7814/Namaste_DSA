/*
    📌 Insert into a Binary Search Tree    Leetcode Problem - 701
    <---------------------------------->   <--------------------->

    You are given the root node of a binary search tree (BST) and a value to insert into the tree. 
    Return the root node of the BST after the insertion. It is guaranteed that the new value does not exist in the original BST.

    🔸 Notice that there may exist multiple valid ways for the insertion, as long as the tree remains a BST after insertion.
       You can return any of them.


    🔁 Example 1:

        🔸 Input: root = [4, 2, 7, 1, 3],  val = 5,
        🔹 Output: [4, 2, 7, 1, 3, 5]

    🔁 Example 2:

        🔸 Input: root = [40, 20, 60, 10, 30, 50, 70],  val = 25
        🔹 Output: [40, 20, 60, 10, 30, 50, 70, null, null, 25]
    
    🔁 Example 3:

        🔸 Input: root = [4, 2, 7, 1, 3, null, null, null, null, null, null],  val = 5
        🔹 Output: [4, 2, 7, 1, 3, 5]
*/


/*
    🔥 Note: Using Buttom Up Approach
*/


/*
    👍 Let’s fix the tree creation, run the insertion, and then do a dry run.


    ✅ Correct Tree Construction (before insertion): The array [4, 2, 7, 1, 3] represents this BST:

        4
       / \
      2   7
     / \
    1   3


    ✅ Insert val = 5

        🔸 Call: insertIntoBST(root, 5);
    

    🔎 Dry Run Step by Step

        1. Start: root = 4, val = 5

            🔸 5 < 4? ❌ → go right.
            🔸 Recursive call: insertIntoBST(root.right, 5) where root.right = 7.


        2. Now at root = 7, val = 5

            🔹 5 < 7? ✅ → go left.
            🔹 Recursive call: insertIntoBST(root.left, 5) where root.left = null.


        3. Now at root = null, val = 5

            🔸 Base case → return new TreeNode(5).

        4. Backtrack:

            🔹 At node 7, root.left = new TreeNode(5).

        5. Backtrack again:

            🔸 At node 4, root.right = 7 (with left child 5).


    ✅ Final Tree After Insertion

        4
       / \
      2   7
     / \  /
    1   3 5
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

var insertIntoBST = function(root, val) {
    /* If tree is empty, new node becomes root. */
    if (!root) return new TreeNode(val);

    if (val < root.val) {
        /* Insert into left subtree. */
        root.left = insertIntoBST(root.left, val);
    } else {
        /* Insert into right subtree. */
        root.right = insertIntoBST(root.right, val);
    }

    return root; /* Return unchanged root. */
};

/*
    🌳 Tree Structure (Binary Search Tree): root = [4, 2, 7, 1, 3],  val = 5,

        4
       / \
      2   7
     / \
    1   3

*/

let root = new TreeNode(4);
root.left = new TreeNode(2);
root.right = new TreeNode(7);
root.left.left = new TreeNode(1);
root.left.right = new TreeNode(3);

console.log(insertIntoBST(root, 5));

/*
    TreeNode {
        val: 4,
        left: TreeNode {
            val: 2,
            left: TreeNode { val: 1, left: null, right: null },
            right: TreeNode { val: 3, left: null, right: null }
        },
        right: TreeNode {
            val: 7,
            left: TreeNode { val: 5, left: null, right: null },
            right: null
        }
    }
*/

/*
    ✅ Final Tree After Insertion:

        4
       / \
      2   7
     / \  /
    1   3 5

*/


/*
    ⏱️ Time Complexity

        🔸 Insertion in a Binary Search Tree depends on the height of the tree (h).
        🔸 At each step, you compare the value and either go left or right.
        🔸 In the worst case, you make h comparisons before inserting.

        So,

        🔹 Best case (balanced BST): height ≈ log n → O(log n)
        🔹 Worst case (skewed BST, like a linked list): height ≈ n → O(n)
        🔹 Average case: O(log n) (for a reasonably balanced tree)

        👉 Time Complexity: O(h) → O(log n) average, O(n) worst case


    💾 Space Complexity

        Your code uses recursion, so space depends on the recursion call stack.
        
        🔸 At most, the recursion goes as deep as the height of the tree (h).
        🔸 No extra data structures are used.

        So,

        🔹 Space Complexity = O(h)
        🔹 Best/Average (balanced tree): O(log n)
        🔹 Worst (skewed tree): O(n)

        👉 Space Complexity: O(log n) average, O(n) worst case.
*/