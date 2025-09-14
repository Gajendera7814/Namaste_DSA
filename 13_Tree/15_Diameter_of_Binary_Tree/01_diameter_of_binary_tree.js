/*
    Diameter of Binary Tree      Leetcode Problem - 543
    <---------------------->     <--------------------->

    Given the root of a binary tree, return the length of the diameter of the tree.

    The diameter of a binary tree is the length of the longest path between any two nodes in a tree. 
    This path may or may not pass through the root.

    The length of a path between two nodes is represented by the number of edges between them.
    

    🔁 Example 1:

        🔸 Input: root = [1, 2, 3, 4, 5],  Output: 3

        🔹 Explanation: 3 is the length of the path [4, 2, 1, 3] or [5, 2, 1, 3].

    🔁 Example 2:

        🔸 Input: root = [1, 2],  Output: 1
*/

/*
    Let’s do a step-by-step dry run of the function for the input tree:

    ✅ Tree Structure:

        1
       / \
      2   3
     / \
    4   5


    1️⃣ Start with findDepth(root) where root = TreeNode(1)

        🔸 We need to compute:

            🔹 leftDepth = findDepth(root.left) → findDepth(TreeNode(2))
            🔹 rightDepth = findDepth(root.right) → findDepth(TreeNode(3))


    2️⃣ Compute findDepth(TreeNode(2)):

        🔹 leftDepth = findDepth(root.left) → findDepth(TreeNode(4))
        🔹 rightDepth = findDepth(root.right) → findDepth(TreeNode(5))


    3️⃣ Compute findDepth(TreeNode(4)):

        🔸 Both left and right are null → base case → return 0.

        👉 So, leftDepth = 0, rightDepth = 0.

            🔹 Compute currDiameter = 0 + 0 = 0
            🔹 Update maxDiameter = max(0, 0) = 0
            🔹 Return 1 + max(0, 0) = 1 (Depth of node 4).


    4️⃣ Compute findDepth(TreeNode(5)):

        🔸 Both left and right are null → base case → return 0.

        👉 So, leftDepth = 0, rightDepth = 0.

            🔹 Compute currDiameter = 0 + 0 = 0
            🔹 Update maxDiameter = max(0, 0) = 0
            🔹 Return 1 + max(0, 0) = 1 (Depth of node 5).


    5️⃣ Back to findDepth(TreeNode(2)):

        🔸 Now: leftDepth = 1 (from node 4), rightDepth = 1 (from node 5).
        🔹 Compute currDiameter = 1 + 1 = 2
        🔸 Update maxDiameter = max(0, 2) = 2
        🔹 Return 1 + max(1, 1) = 2 (Depth of node 2).


    6️⃣ Compute findDepth(TreeNode(3)):

        🔸 Both left and right are null → base case → return 0.

        👉 So, leftDepth = 0, rightDepth = 0.

            🔹 Compute currDiameter = 0 + 0 = 0
            🔹 maxDiameter = max(2, 0) = 2 (no change).
            🔹 Return 1 + max(0, 0) = 1 (Depth of node 3).


    7️⃣ Back to findDepth(TreeNode(1)):

        🔸 Now: leftDepth = 2 (from node 2), rightDepth = 1 (from node 3).
        🔹 Compute currDiameter = 2 + 1 = 3
        🔸 Update maxDiameter = max(2, 3) = 3
        🔹 Return 1 + max(2, 1) = 3 (Depth of root).


    ✅ Final Output: After recursion finishes, the function returns maxDiameter = 3.
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const diameterOfBinaryTree = (root) => {
    let maxDiameter = 0;

    let findDepth = (curr) => {
        if (!curr) return 0;

        let leftDepth = findDepth(curr.left);
        let rightDepth = findDepth(curr.right);      
        let currDiameter = leftDepth + rightDepth;
        maxDiameter = Math.max(currDiameter, maxDiameter);
        return 1 + Math.max(leftDepth, rightDepth);
    }

    findDepth(root);
    return maxDiameter;
};

/*
    ✅ Tree Structure Diagram:

        1
       / \
      2   3
     / \
    4   5
*/

const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

console.log(diameterOfBinaryTree(root));  // Output: 3


/*
    ⏱️ Time Complexity

        Let n be the number of nodes in the tree.

        🔸 For every node, we compute findDepth(curr.left) and findDepth(curr.right), and do constant work 
           (updating diameter, computing max).

        🔸 Every node is visited exactly once.

        👉 So overall, the time complexity is: O(n), Where n = total number of nodes in the tree.


    💾 Space Complexity

        🔸 The space usage comes from the recursive call stack.
            
        🔸 In the worst case (unbalanced tree), the recursion depth can be up to n (all nodes in a single branch).

        🔸 In the best case (perfectly balanced tree), the recursion depth is O(log n).

        👉 So the space complexity is: O(h), where h is the height of the tree

            🔹 In the worst case: O(n)

            🔹 In the average or balanced case: O(log n)
*/