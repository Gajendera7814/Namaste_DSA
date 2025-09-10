/*
    Symmetric Tree - Recursive Approach      Leetcode Problem - 101
    <--------------------------------->     <--------------------->

    Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).

    🔁 Example 1:

        🔸 Input: root = [1, 2, 2, 3, 4, 4, 3],  Output: true

    🔁 Example 2:

        🔸 Input: root = [1, 2, 2, null, 3, null, 3],  Output: false
*/

/*
    🎯 Using Top-Down Approach
    <------------------------->

    🔸 Use a helper function isMirror(left, right) to compare two nodes.

    🔸 The tree is symmetric if:

        🔹 Both left and right subtrees are null → return true.
        🔹 Only one is null → return false.

    🔸 Their values match and: 

        🔹 Left’s left subtree mirrors Right’s right subtree.
        🔹 Left’s right subtree mirrors Right’s left subtree.
        🔹 Start the comparison with root.left and root.right.
*/

/*
    ✅ Input Tree:

        1
     /     \
    2       2
   / \     / \
  3   4   4   3
    

    🔁 Function Call: isSymmetric(root);
    
        🔸 This triggers: isMirror(root.left, root.right)

        👉 So: isMirror(TreeNode(2), TreeNode(2))
    

    🔁 Step 1:

        🔸 left.val (2) == right.val (2) → true
        🔸 Now, recursively check:

        1. isMirror(left.left, right.right) → isMirror(3, 3)
        2. isMirror(left.right, right.left) → isMirror(4, 4)


    🔁 Step 2a: isMirror(3, 3)

        🔸 left.val (3) == right.val (3) → true
        🔸 Then recursively check:

        🔹 isMirror(left.left, right.right) → isMirror(null, null) → true
        🔹 isMirror(left.right, right.left) → isMirror(null, null) → true

        👉 So, isMirror(3, 3) returns true.


    🔁 Step 2b: isMirror(4, 4)

        🔸 left.val (4) == right.val (4) → true
        🔸 Then recursively check:

        🔹 isMirror(left.left, right.right) → isMirror(null, null) → true
        🔹 isMirror(left.right, right.left) → isMirror(null, null) → true
        
        👉 So, isMirror(4, 4) returns true.


    🔁 Step 3:

        🔸 Both Step 2a and Step 2b returned true, so: isMirror(TreeNode(2), TreeNode(2)) → true

    ✅ Final Result: isSymmetric(root) → true
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const isSymmetric = (root) => {
    if (!root) return true;

    const isMirror = (left, right) => {
        if (!left && !right) return true;
        if (!left || !right) return false;

        return left.val === right.val &&
            isMirror(left.left, right.right) &&
            isMirror(left.right, right.left);
    };

    return isMirror(root.left, root.right);
};

/*
    The tree structure is:

        1
     /     \
    2       2
   / \     / \
  3   4   4   3

*/

const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(2);

root.left.left = new TreeNode(3);
root.left.right = new TreeNode(4);

root.right.left = new TreeNode(4);
root.right.right = new TreeNode(3);

console.log(isSymmetric(root));  // Output: true

/*
    ⏱️ Time Complexity

        Let n be the number of nodes in the binary tree.

        🔸 In the worst case, we need to visit every node exactly once.

        🔹 At each node, we perform constant-time comparisons and recursive calls.

        👉 Therefore, the time complexity is = O(n)


    💾 Space Complexity

        The space used depends on the recursion call stack.

        🔸 In the best case (balanced tree), the recursion depth will be O(log n).
            
        🔸 In the worst case (completely skewed tree), the recursion depth will be O(n).

        👉 Therefore, the space complexity is = O(h), where h is the height of the tree

            🔹 In balanced trees: O(log n)

            🔹 In worst-case (skewed): O(n)
*/