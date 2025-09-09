/*
    Path Sum     Leetcode Problem - 112
    <------->    <--------------------->

    Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such 
    that adding up all the values along the path equals targetSum.

    A leaf is a node with no children.

    🔁 Example 1:

        🔸 Input: root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1],  targetSum = 22
        🔹 Output: true

        👉 Explanation: The root-to-leaf path with the target sum is shown.

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3],  targetSum = 5
        🔹 Output: false

        👉 Explanation: There are two root-to-leaf paths in the tree:

            (1 --> 2): The sum is 3.
            (1 --> 3): The sum is 4.

            There is no root-to-leaf path with sum = 5.

    🔁 Example 3:

        🔸 Input: root = [], targetSum = 0
        🔹 Output: false
        
        👉 Explanation: Since the tree is empty, there are no root-to-leaf paths.
*/

/*
    🎯 Using Top-Down Approach
    <------------------------->

    🔸 At each node, we add the current node's value to the running sum (currSum).
    🔹 If we reach a leaf node and the sum equals the targetSum, we update ans = true.
    🔸 We recursively check both left and right subtrees.
*/

/*
    Tree structure:

          5
        /   \
      4       8
    /       /   \
  11      13    4
 /   \             \
7     2             1

*/

/*
    ✅ Initial Call: hasPathSum(root, 22);

        🔸 targetSum = 22
        🔸 Start with curr = root (5), currSum = 0

    
    🔁 Step 1: At Node 5

        🔹 newSum = 0 + 5 = 5
        🔹 Not a leaf → Recurse into left and right children.


        📦 Step 1.1: Go Left to Node 4

            🔸 newSum = 5 + 4 = 9
            🔹 Not a leaf → Recurse into left and right.

        📦 Step 1.1.1: Go Left to Node 11

            🔸 newSum = 9 + 11 = 20
            🔹 Not a leaf → Recurse into left and right.

        📦 Step 1.1.1.1: Go Left to Node 7 (Leaf)

            🔸 newSum = 20 + 7 = 27
            🔹 Is 27 == 22? → No → Return.

        📦 Step 1.1.1.2: Go Right to Node 2 (Leaf)

            🔸 newSum = 20 + 2 = 22
            🔹 Is 22 == 22? → YES → Set ans = true

            👉 At this point, we found a valid path: 5 → 4 → 11 → 2 = 5 + 4 + 11 + 2 = 22


    🔁 Step 1.2: Continue Right from Node 5 to Node 8

        Even though ans is already true, the function continues exploring all paths.

        🔸 newSum = 5 + 8 = 13
        🔸 Not a leaf → Recurse into left and right.

        🔁 Step 1.2.1: Go Left to Node 13 (Leaf)

            🔸 newSum = 13 + 13 = 26
            🔹 Is 26 == 22? → No → Return.

        🔁 Step 1.2.2: Go Right to Node 4

            🔸 newSum = 13 + 4 = 17
            🔹 Not a leaf → Recurse into left and right.

        🔁 Step 1.2.2.1: Go Left → null → Skip.

        🔁 Step 1.2.2.2: Go Right to Node 1 (Leaf)

            🔸 newSum = 17 + 1 = 18
            🔹 Is 18 == 22? → No → Return.

    ✅ Final Result: true

    ✅ Path Found: 5 → 4 → 11 → 2 = 5 + 4 + 11 + 2 = 22
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const hasPathSum = (root, targetSum) => {
    if (!root) return false;

    let ans = false;

    const traverse = (curr, currSum) => {
        let newSum = currSum + curr.val;

        if (!curr.left && !curr.right) {
            if (newSum === targetSum) {
                ans = ans || true;
            }
        }

        curr.left && traverse(curr.left, newSum);
        curr.right && traverse(curr.right, newSum);
    };

    traverse(root, 0);

    return ans;
};

/*
    Tree structure:

          5
        /   \
      4       8
    /       /   \
  11      13    4
 /   \             \
7     2             1

*/

const root = new TreeNode(5);
root.left = new TreeNode(4);
root.right = new TreeNode(8);

root.left.left = new TreeNode(11);
root.right.left = new TreeNode(13);
root.right.right = new TreeNode(4);

root.left.left.left = new TreeNode(7);
root.left.left.right = new TreeNode(2);
root.right.right.right = new TreeNode(1);

console.log(hasPathSum(root, 22));  // Output: true

/*
    ⏱️ Time Complexity

        The function performs a depth-first traversal (DFS) of the binary tree.

        🔸 In the worst case, we visit every node once.

        🔹 Let n = number of nodes in the tree.

        👉 So, Time Complexity = O(n)


    💾 Space Complexity

        The space used depends on the recursion call stack depth.

            🔸 In the worst case (a completely unbalanced tree), the recursion depth can go up to n → space is O(n).
            
            🔸 In the best case (a balanced tree), the recursion depth is proportional to the height of the tree → O(log n).

        👉 So, overall: Space Complexity = O(h), where h is the height of the tree

            In the worst case: O(n)
*/