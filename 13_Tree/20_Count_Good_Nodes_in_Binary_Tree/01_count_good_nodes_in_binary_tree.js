/*
    Count Good Nodes in Binary Tree     Leetcode Problem - 1448
    <------------------------------>    <---------------------->

    Given a binary tree root, a node X in the tree is named good if in the path from root to X there are no nodes with a 
    value greater than X.

    Return the number of good nodes in the binary tree.

    🔁 Example 1:

        🔸 Input: root = [3, 1, 4, 3, null, 1, 5],  Output: 4

        🔹 Explanation: Nodes in blue are good.
            
            Root Node (3) is always a good node.
            Node 4 -> (3,4) is the maximum value in the path starting from the root.
            Node 5 -> (3,4,5) is the maximum value in the path
            Node 3 -> (3,1,3) is the maximum value in the path.

    🔁 Example 2:

        🔸 Input: root = [3, 3, null, 4, 2],  Output: 3
        🔹 Explanation: Node 2 -> (3, 3, 2) is not good, because "3" is higher than it.

    🔁 Example 3:

        🔸 Input: root = [1],  Output: 1
        🔹 Explanation: Root is considered as good.
*/

/*
    🎯 Approach
    <----------->

    🔸 Use DFS traversal starting from the root.

    🔹 Keep track of the maximum value seen so far (maxSeenSoFar) along the path.

    🔸 For each node:

        🔹 If node.val >= maxSeenSoFar, it’s a good node → increment count.

    🔸 Update maxSeenSoFar to Math.max(curr.val, maxSeenSoFar).

    🔹 Recurse for left and right children.

    🔸 Return the total count of good nodes.
*/

/*
    Let’s dry run step by step for

    ✅ Input Tree: [3, 1, 4, 3, null, 1, 5]

        3
       / \
      1   4
     /   / \
    3   1   5


    🔁 Start

        🔸 ans = 0
        🔸 Call traversal(root = 3, maxSeenSoFar = -∞)

    
    🔁 Step 1: Node = 3

        🔸 3 >= -∞ → ✅ Good node → ans = 1
        🔹 Update currMax = max(-∞, 3) = 3
        🔸 Traverse left → node = 1
        🔹 Traverse right → node = 4

    🔁 Step 2: Node = 1 (left child of 3)

        🔸 1 >= 3 → ❌ Not good
        🔹 currMax = max(3, 1) = 3
        🔸 Traverse left → node = 3

    🔁 Step 3: Node = 3 (left child of 1)

        🔸 3 >= 3 → ✅ Good → ans = 2
        🔹 currMax = max(3, 3) = 3
        🔸 No children → return

        👉 Backtrack → Now traverse right side

    🔁 Step 4: Node = 4 (right child of 3)

        🔸 4 >= 3 → ✅ Good → ans = 3
        🔹 currMax = max(3, 4) = 4
        🔸 Traverse left → node = 1
        🔹 Traverse right → node = 5

    🔁 Step 5: Node = 1 (left child of 4)

        🔸 1 >= 4 → ❌ Not good
        🔹 currMax = max(4, 1) = 4
        🔸 No children → return

    🔁 Step 6: Node = 5 (right child of 4)

        🔸 5 >= 4 → ✅ Good → ans = 4
        🔹 currMax = max(4, 5) = 5
        🔸 No children → return

    ✅ Final Answer: ans = 4
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const goodNodes = (root) => {
    let ans = 0;

    /* DFS Traversal helper function. */
    const traversal = (curr, maxSeenSoFar) => {
        /* If current node value is greater than or equal to the max value seen so far, it's a "good node". */
        if (curr.val >= maxSeenSoFar) {
            ans++;
        }

        /* Update the maximum value seen so far along this path. */
        let currMax = Math.max(maxSeenSoFar, curr.val);

        /* Recursively traverse left and right children if they exist. */
        if (curr.left) traversal(curr.left, currMax);
        if (curr.right) traversal(curr.right, currMax);
    };

    /* Start traversal from root with initial maxSeenSoFar as -Infinity. */
    traversal(root, -Infinity);

    return ans;
};

/*
    ✅ Construct the tree: [3, 1, 4, 3, null, 1, 5]

       3
      / \
     1   4
    /   / \
   3   1   5

*/
const root = new TreeNode(3);
root.left = new TreeNode(1);
root.right = new TreeNode(4);
root.left.left = new TreeNode(3);
root.right.left = new TreeNode(1);
root.right.right = new TreeNode(5);

console.log(goodNodes(root)); // Output: 4


/*
    ⏱️ Time Complexity

        Let n is the number of nodes in the tree.

        🔸 The function does a DFS traversal of the entire binary tree.

        🔸 Each node is visited exactly once.

        🔸 At each node, we do only O(1) work (comparison + max update).

        👉 So overall, the time complexity is: O(n)


    💾 Space Complexity

        🔸 Recursive Call Stack:

            🔹 In the worst case (a skewed tree like a linked list), recursion depth = n.
            🔹 In the best case (a balanced tree), recursion depth = O(log n).
                        
        🔸 Extra Variables:

            🔹 We only store ans (integer) and currMax (integer).
            🔹 That’s O(1) extra memory.

        👉 So, total space complexity → O(h),  where h = height of the tree.

            🔸 Worst-case (skewed tree): O(N)
            🔸 Best-case (balanced tree): O(log N)
*/