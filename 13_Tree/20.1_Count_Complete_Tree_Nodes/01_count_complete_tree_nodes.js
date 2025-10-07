/*
    📌 Count Complete Tree Nodes     Leetcode Problem - 222
    <--------------------------->    <--------------------->

    Given the root of a complete binary tree, return the number of the nodes in the tree.

    According to Wikipedia, every level, except possibly the last, is completely filled in a complete binary tree, 
    and all nodes in the last level are as far left as possible. It can have between 1 and 2h nodes inclusive at the last level h.

    Design an algorithm that runs in less than O(n) time complexity.

    🔁 Example 1:

        🔸 Input: root = [1, 2, 3, 4, 5, 6],  Output: 6
    
    🔁 Example 2:

        🔸 Input: root = [],  Output: 0

    🔁 Example 2:

        🔸 Input: root = [1],  Output: 1
*/

/*
    🔸 Input: root = [1, 2, 3, 4, 5, 6]
    🔹 Output: 6

    🧩 Step 1: Tree Structure

           1
         /   \
        2     3
       / \   /
      4   5 6


    ▶️ Call 1: countNodes(root = 1)

        🔁 Step 1: Compute Left Height

            🔸 leftHeight(1) → traverse down .left

                🔹 1 → 2 → 4 → null
                🔹 height = 3


        🔁 Step 2: Compute Right Height

            🔸 rightHeight(1) → traverse down .right

                🔹 1 → 3 → null (because 3.right is null)
                🔹 height = 2

        So:

            🔹 left = 3
            🔹 right = 2

            ❌ Heights are not equal → not a perfect binary tree.
            We must recursively count.


    ▶️ Step 3: Recursive Formula

        🔸 return 1 + countNodes(root.left) + countNodes(root.right)

        So:

        countNodes(1)
        = 1 + countNodes(2) + countNodes(3)


    ▶️ Call 2: countNodes(root.left = 2)

        💾 Subtree:

             2
            / \
           4   5

        🔹 leftHeight(2)

            🔸 2 → 4 → null → height = 2

        🔹 rightHeight(2)

            🔸 2 → 5 → null → height = 2

        ✅ Equal heights → perfect binary tree.

            So: countNodes(2) = 2² - 1 = 3


    ▶️ Call 3: countNodes(root.right = 3)

        💾 Subtree:

             3
            /
           6

        🔹 leftHeight(3)

            🔸 3 → 6 → null → height = 2

        🔹 rightHeight(3)

            🔸 3 → null → height = 1

        ❌ Not equal → recurse again:

        countNodes(3)
        = 1 + countNodes(3.left) + countNodes(3.right)


    ▶️ Call 4: 
        
        🔹 countNodes(3.left = 6)

            🔸 6 → leaf node

        🔹 leftHeight(6)

            🔸 6 → null → height = 1

        🔹 rightHeight(6)

            🔸 6 → null → height = 1

        ✅ Equal → perfect binary tree.

        👉 countNodes(6) = 2¹ - 1 = 1


    ▶️ Call 5: countNodes(3.right = null) → 0

        🔁 Back to Call 3:

            countNodes(3)
            = 1 + countNodes(6) + countNodes(null)
            = 1 + 1 + 0
            = 2

        🔁 Back to Call 1:

            countNodes(1)
            = 1 + countNodes(2) + countNodes(3)
            = 1 + 3 + 2
            = 6 ✅


    🧮 Final Answer: Output → 6

    🌳 Final Tree Diagram (for clarity)

           1
         /   \
        2     3
       / \   /
      4   5 6

*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const countNodes = (root) => {
    /* Base case */
    if (!root) return 0;

    /* Function to find left height */
    const leftHeight = (node) => {
        let height = 0;
        while (node) {
            height++;
            node = node.left;
        }
        return height;
    };

    /* Function to find right height */
    const rightHeight = (node) => {
        let height = 0;
        while (node) {
            height++;
            node = node.right;
        }
        return height;
    };

    /* Calculate left and right heights */
    let left = leftHeight(root);
    let right = rightHeight(root);

    /* If equal → perfect binary tree */
    if (left === right) {
        /* 2 ^ height - 1 nodes in a perfect binary tree */
        return Math.pow(2, left) - 1;
    }

    /* Otherwise, recursively count left + right + root */
    return 1 + countNodes(root.left) + countNodes(root.right);
};

/*
    🌳 Tree Structure: root = [1, 2, 3, 4, 5, 6]

           1
         /   \
        2     3
       / \   /
      4   5 6

*/

let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.left = new TreeNode(6);

console.log(countNodes(root));