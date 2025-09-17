/*
    Lowest Common Ancestor of a Binary Tree     Leetcode Problem - 236
    <-------------------------------------->    <-------------------->

    Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree.

    According to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as 
    the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).”

    🔁 Example 1:

        🔸 Input: root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4],  p = 5,  q = 1
        🔹 Output: 3
        
        Explanation: The LCA of nodes 5 and 1 is 3.

    🔁 Example 2:

        🔸 Input: root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4],  p = 5,  q = 4
        🔹 Output: 5
        
        Explanation: The LCA of nodes 5 and 4 is 5, since a node can be a descendant of itself according to the LCA definition.

    🔁 Example 3:

        🔸 Input: root = [1, 2],  p = 1,  q = 2
        🔹 Output: 1
*/

/*
    🎯 Approach
    <----------->

    🔸 Use post-order traversal to explore the tree.

    🔸 Recursively count how many of the target nodes (p or q) are found in the left and right subtrees.

    🔸 If the current node is either p or q, increment the count.

    🔸 When the total count from left + right + current node becomes 2, this node is the Lowest Common Ancestor.

    🔸 Return the stored lca node after traversal.
*/


/*
    Here’s a step-by-step dry run of the algorithm using the input:

    ✅ Tree structure (visual representation):

        3
       / \
      5   1
     / \  / \
    6   2 0  8
       / \
      7   4


    🔁 Given:

        🔸 p = 5 (root.left)
        🔸 q = 1 (root.right)


    🔁 Step 1: Start from root (3)

        🔸 Current node = 3
        🔸 Call traversal(root.left) → subtree rooted at node 5
        🔸 Call traversal(root.right) → subtree rooted at node 1


    🔁 Step 2: Left Subtree (node 5)

        🌟 Current node = 5

        🔸 Call traversal(5.left) → node 6

            🌟 Node 6 has no children:

                🔹 traversal(6.left) → null → returns 0
                🔹 traversal(6.right) → null → returns 0

            🔸 curr.val === p.val || q.val → 6 ≠ 5 and 6 ≠ 1 → false
            🔸 Total count = 0 → returns 0

        🌟 Call traversal(5.right) → node 2

            🔸 Current node = 2
            🔸 Call traversal(2.left) → node 7

                🌟 Node 7 has no children:

                    🔹 Both left and right return 0
                    🔹 7 ≠ p or q → count = 0 → returns 0

            🔸 Call traversal(2.right) → node 4

                🌟 Node 4 has no children:

                    🔹 Both left and right return 0
                    🔹 4 ≠ p or q → count = 0 → returns 0

            🔸 2 ≠ p or q → count = 0 → returns 0

        🌟 Check if current node (5) is p or q:

            🔹 5 === p.val → true → count = 1

        🔸 Total count = 1 (from current node) + 0 (left) + 0 (right) = 1
        🔸 Return 1


    🔁 Step 3: Right Subtree (node 1)

        🌟 Current node = 1
        
        🔸 Call traversal(1.left) → node 0

            🌟 Node 0 has no children:

                🔹 Both left and right return 0
                🔹 0 ≠ p or q → count = 0 → returns 0

        🔸 Call traversal(1.right) → node 8

            🌟 Node 8 has no children:

                🔹 Both left and right return 0
                🔹 8 ≠ p or q → count = 0 → returns 0

        🌟 Check if current node (1) is p or q:

            🔹 1 === q.val → true → count = 1

        🔸 Total count = 1 (from current node) + 0 (left) + 0 (right) = 1
        🔸 Return 1


    🔁 Step 4: Back to Root (node 3)

        🔸 Current node = 3
        🔸 Left subtree returned 1 (from step 2)
        🔸 Right subtree returned 1 (from step 3)
        🔸 Current node (3) is neither p nor q → count remains the same.
        🔸 Total count = 1 (left) + 1 (right) + 0 (curr node) = 2
        🔸 Since count === 2 and lca is not yet set, set lca = curr (3)


    🔁 Step 5: Return result

        🔹 The traversal continues but since lca is already set, nothing changes.
        🔹 Final LCA = node with value 3.


    ✅ Final Output: Lowest Common Ancestor of 5 and 1 is: 3


    ⚡ Summary:

    🔸 Recursive traversal checks every node.
    🔹 Counts the presence of p and q.
    🔹 The first node where the count sums to 2 becomes the LCA.
    🔸 For this example, the correct result is node 3.
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

/* Function to find the Lowest Common Ancestor (LCA) of two nodes */
const lowestCommonAncestor = (root, p, q) => {
    let lca = null;  /* Variable to store the LCA once found */

    const traversal = (curr) => {
        let count = 0;

        /* Base case: if current node is null, return 0 */
        if (!curr) return 0;

        /* Recursively search left and right subtrees */
        let ansOnLeft = traversal(curr.left);
        let ansOnRight = traversal(curr.right);

        /* Check if the current node matches p or q */
        if (curr.val === p.val || curr.val === q.val) {
            count++;
        }

        /* Total matches found in left, right, and current node */
        count = count + ansOnLeft + ansOnRight;

        /* If both nodes are found and LCA is not already set, set it */
        if (count === 2 && !lca) {
            lca = curr;
        }

        /* Return how many targets were found in this subtree */
        return count;
    };

    traversal(root);

    /* Return the lowest common ancestor */
    return lca;
};

/*
    ✅ Tree Structure Diagram:

        3
       / \
      5   1
     / \  / \
    6   2 0  8
       / \
      7   4

*/

const root = new TreeNode(3);
root.left = new TreeNode(5);
root.right = new TreeNode(1);

root.left.left = new TreeNode(6);
root.left.right = new TreeNode(2);

root.right.left = new TreeNode(0);
root.right.right = new TreeNode(8);

root.left.right.left = new TreeNode(7);
root.left.right.right = new TreeNode(4);

/* Define nodes p and q for which we want to find the LCA */
const p = root.left;      // Node with value 5
const q = root.right;     // Node with value 1


const lca = lowestCommonAncestor(root, p, q);
console.log(`Lowest Common Ancestor of ${p.val} and ${q.val} is: ${lca.val}`);


/*
    ⏱️ Time Complexity

        Let n is the number of nodes in the tree.

        🔸 The function performs a single traversal of the entire binary tree.

        🔸 Every node is visited exactly once.

        👉 So overall, the time complexity is: O(n)


    💾 Space Complexity

        🔸 The main space usage comes from the recursion stack during the depth-first traversal.
                        
        🔸 In the worst case (completely unbalanced tree), the recursion stack depth will be O(n).

        🔸 In the best case (completely balanced tree), the recursion stack depth will be O(log n).

        👉 So, total space complexity → O(h), where h is the height of the tree

            Worst case: O(n)
            Best case: O(log n)
*/