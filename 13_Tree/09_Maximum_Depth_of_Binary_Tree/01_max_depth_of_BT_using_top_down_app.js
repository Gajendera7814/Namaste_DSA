/*
    Maximum Depth of Binary Tree    Leetcode Problem - 104
    <-------------------------->    <--------------------->

    Given the root of a binary tree, return its maximum depth.

    A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest 
    leaf node.

    🔁 Example 1:

        🔸 Input: root = [3, 9, 20, null, null, 15, 7],  Output: 3

    🔁 Example 2:

        🔸 Input: root = [1, null, 2],  Output: 2
*/

/*
    🎯 Using Top-Down Approach
    <------------------------->

    Depth = The distance from the root node to a leaf node (measured from top to bottom).

    🔸 Begin at the root node.
    🔹 Recursively traverse the left and right subtrees.
    🔸 Increment the depth at each step as you move down the tree.
    🔹 Continue the process until you reach the leaf nodes.

    At each level of recursion, we will track and update the maximum depth encountered so far.
*/

/*
    ✅ Input array: [3, 9, 20, null, null, 15, 7]

        3
       / \
      9   20
          / \
        15   7



    ✅  Initial Call:

        maxDepth(root);  → root has value 3

        maxDepth = 0


    🔁 Step 1: Traverse Node 3 (depth = 1)

        🔸 Update maxDepth = max(0, 1) → 1
        🔹 Recurse into root.left (9) and root.right (20)


    🔁 Step 2: Traverse Node 9 (depth = 2)

        🔸 Update maxDepth = max(1, 2) → 2
        🔹 9.left and 9.right are null → Return.


    🔁 Step 3: Traverse Node 20 (depth = 2)

        🔸 Update maxDepth = max(2, 2) → 2
        🔹 Recurse into 20.left (15) and 20.right (7)


    🔁 Step 4: Traverse Node 15 (depth = 3)

        🔸 Update maxDepth = max(2, 3) → 3
        🔹 15.left and 15.right are null → Return.


    🔁 Step 5: Traverse Node 7 (depth = 3)

        🔸 Update maxDepth = max(3, 3) → 3
        🔹 7.left and 7.right are null → Return.

    🎯 Final result: maxDepth = 3
    
    ✅ Final Output: 3
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const maxDepth = (root) => {
    if (!root) return 0;

    let maxDepth = 0;

    const traverse = (curr, depth) => {
        maxDepth = Math.max(maxDepth, depth);
        curr.left && traverse(curr.left, depth + 1);
        curr.right && traverse(curr.right, depth + 1);
    };

    traverse(root, 1);

    return maxDepth;
};

/*
    Tree structure:

        3
       / \
      9   20
          / \
        15   7
*/

const root = new TreeNode(3);
root.left = new TreeNode(9);
root.right = new TreeNode(20);
root.right.left = new TreeNode(15);
root.right.right = new TreeNode(7);

console.log("Depth of tree is:", maxDepth(root)); // Output: Depth of tree is: 3


/*
    ⏱️ Time Complexity

        At every node, we visit it exactly once during the recursive traversal.

        🔸 If n = number of nodes in the tree, the time complexity is: O(n)

    💾 Space Complexity

        The extra space used is due to the recursive call stack.

            🔸 In the worst case (when the tree is completely unbalanced, e.g a linked list), the recursion depth will be n.
            
                Space complexity = O(n)

            🔸 In the best case (a balanced binary tree), the maximum recursion depth is proportional to the height of the tree, which is O(log n).

        👉 So, overall: Space Complexity = O(h), Where h = height of the tree (between log n and n depending on tree balance).
*/