/*
    Symmetric Tree - Iterative Approach      Leetcode Problem - 101
    <--------------------------------->      <--------------------->

    Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).

    🔁 Example 1:

        🔸 Input: root = [1, 2, 2, 3, 4, 4, 3],  Output: true

    🔁 Example 2:

        🔸 Input: root = [1, 2, 2, null, 3, null, 3],  Output: false
*/

/*
    🎯 Using Top-Down Approach
    <------------------------->

    🔸 Use a queue to compare nodes in mirror positions.

    🔸 Start by pushing root.left and root.right into the queue.

    🔸 While the queue has elements:

        🔹 Pop two nodes p1 and p2.
        🔹 If both are null, continue (they're symmetric).
        🔹 If only one is null or their values don’t match, return false.

    🔸 Enqueue their children in mirror order:

        🔹 p1.left with p2.right.
        🔹 p1.right with p2.left.
        🔹 If all mirror pairs match, return true.
*/

/*
    ✅ Input Tree:

        1
     /     \
    2       2
   / \     / \
  3   4   4   3


    🔁 Step 1: Initialize Queue

        🔸 queue = [root.left, root.right];  ---→  [2, 2]

    🔁 Step 2: First Iteration

            🔹 pair1 = queue.shift();  ---→ 2 (left child)
            🔹 pair2 = queue.shift();  ---→ 2 (right child)

        Check:

            🔸 Both pair1 and pair2 are not null ---→ proceed.
            🔸 pair1.val === pair2.val → 2 === 2 ---→ true.

        Add to queue:

            queue.push(pair1.left, pair2.right);  ---→ [3, 3]
            queue.push(pair1.right, pair2.left);  ---→ [4, 4]
    

        👉 So now: queue = [3, 3, 4, 4]
    

    🔁 Step 3: Second Iteration

            🔹 pair1 = queue.shift();  ---→ 3
            🔹 pair2 = queue.shift();  ---→ 3

        Check:

            🔸 Both non-null, values match: 3 === 3 ---→ true.

        Add to queue:

            queue.push(pair1.left, pair2.right);  ---→ [null, null]
            queue.push(pair1.right, pair2.left);  ---→ [null, null]


        👉 Now: queue = [4, 4, null, null, null, null]
    

    🔁 Step 4: Third Iteration

            🔹 pair1 = queue.shift();  ---→ 4
            🔹 pair2 = queue.shift();  ---→ 4

        Check:

            🔸 Both non-null, values match: 4 === 4 ---→ true.

        Add to queue:

            queue.push(pair1.left, pair2.right);  ---→ [null, null]
            queue.push(pair1.right, pair2.left);  ---→ [null, null]
        

        👉 Now: queue = [null, null, null, null, null, null, null, null]
        

    🔁 Step 5: Iterations with null pairs

        Each time:

            🔸 pair1 = null, pair2 = null → skip (continue the loop).

        👉 This continues until the queue becomes empty.


    🔁 Final Step: Queue is empty

        🔹 All corresponding node pairs matched symmetrically.
        🔹 No mismatch found.

    🎯 Function returns: return true;

    ✅ Conclusion: The tree is symmetric → Output: true
*/


class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const isSymmetric = (root) => {
    let queue = [root.left, root.right];

    while (queue.length) {
        let pair1 = queue.shift();
        let pair2 = queue.shift();

        if (!pair1 && !pair2) continue;

        if (!pair1 || !pair2) return false;

        if (pair1.val !== pair2.val) return false;

        queue.push(pair1.left, pair2.right);
        queue.push(pair1.right, pair2.left);
    }

    return true;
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

        Let n = total number of nodes in the tree.

        🔸 We process each node exactly once.

        🔹 At every step, we perform constant-time operations: comparisons and queue operations.

        👉 Therefore, the time complexity is = O(n)


    💾 Space Complexity

        🔸 The queue holds pairs of nodes.
            
        🔸 In the worst case (full binary tree), at the level where the tree is widest (the bottom level), 
           the queue could hold up to O(n) nodes.

        🔹 Specifically:

            🔸 In a balanced tree, the maximum number of nodes in the queue happens when processing 
               the last level → approximately n / 2 nodes → O(n).

        👉 Therefore, space complexity is: O(n)
*/