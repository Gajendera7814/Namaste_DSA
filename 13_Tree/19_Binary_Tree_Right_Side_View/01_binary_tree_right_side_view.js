/*
    Binary Tree Right Side View     Leetcode Problem - 199
    <------------------------->     <--------------------->

    Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes 
    you can see ordered from top to bottom.

    🔁 Example 1:

        🔸 Input: root = [1, 2, 3, null, 5, null, 4],  Output: [1, 3, 4]

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3, 4, null, null, null, 5],  Output: [1, 3, 4, 5]

    🔁 Example 3:

        🔸 Input: root = [1, null, 3],  Output: [1, 3]

    🔁 Example 4:

        🔸 Input: root = [],  Output: []
*/

/*
    let’s dry run this code step by step with the tree:

        🔹 Input: [1, 2, 3, 4, null, null, null, 5]

    ✅ Tree structure:
    
        1
      /   \
     2     3
    /
   4
  /
 5

    🔁 Initialization

        🔸 ans = []
        🔸 queue = [1]


    🔁 Level 0

        🔸 levelSize = 1
        🔸 Loop over 1 node:

            🔹 curr = 1
            🔹 i === 0 → push 1 → ans = [1]
            🔹 Push children → queue = [3, 2] (right first, then left)

    🔁 Level 1

        🔸 levelSize = 2
        🔸 Loop over 2 nodes:

            🔸 First iteration (i=0):

                🔹 curr = 3
                🔹 i === 0 → push 3 → ans = [1, 3]
                🔹 No children → queue unchanged
            
            🔸 Second iteration (i=1):

                🔹 curr = 2
                🔹 Not pushed into ans (since i ≠ 0)
                🔹 Has left child → push left → queue = [4]

    🔁 Level 2

        🔸 levelSize = 1
        🔸 Loop over 1 node:

            🔹 curr = 4
            🔹 i === 0 → push 4 → ans = [1, 3, 4]
            🔹 Has left child → push left → queue = [5]


    🔁 Level 3

        🔸 levelSize = 1
        🔸 Loop over 1 node:

            🔹 curr = 5
            🔹 i === 0 → push 5 → ans = [1, 3, 4, 5]
            🔹 No children → queue empty

    🔁 End

        🔸 Queue is empty → return ans
        🔸 Final output → [1, 3, 4, 5]
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const rightSideView = (root) => {
    /* Base Case: if tree is empty, return [] */
    if (!root) return [];

    let ans = [];          /* Store final right side view. */
    let queue = [root];    /* BFS queue, starting with root node. */

    while (queue.length) {
        let levelSize = queue.length; /* Number of nodes at this level. */

        for (let i = 0; i < levelSize; i++) {
            /* Take node from queue. */
            let curr = queue.shift();

            /* Since we are pushing right child first, the first node we encounter at each level will be the rightmost one. */
            if (i === 0) ans.push(curr.val);

            /* Push children into queue (right first, then left). */
            if (curr.right) queue.push(curr.right);
            if (curr.left) queue.push(curr.left);
        }
    }

    return ans;
};

/*
    ✅ Tree structure: Build tree from [1, 2, 3, 4, null, null, null, 5]

        1
      /   \
     2     3
    /
   4
  /
 5

*/

const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.left.left = new TreeNode(5);

console.log(rightSideView(root)); // Output: [1, 3, 4, 5]


/*
    ⏱️ Time Complexity

        Let n is the number of nodes in the tree.

        🔸 We traverse the tree level by level using BFS.

        🔸 Each node is:

            🔹 Pushed into the queue once.
            🔹 Popped from the queue once.

        🔸 Constant work per node (checking children, pushing into queue, etc.).

        👉 So overall, the time complexity is: O(n)


    💾 Space Complexity

        🔸 Queue storage (BFS):

            🔹 In the worst case (a full binary tree), the last level may hold about n/2 nodes in the queue.
            🔹 So queue space = O(n) in the worst case.
                        
        🔸 Answer array (ans):

            🔹 Stores at most one value per level.
            🔹 In worst case, height = h, so size of ans = O(h).
            🔹 For a skewed tree, h = n.
            🔹 But this is still ≤ O(n).

        👉 So, total space complexity → O(n)
*/