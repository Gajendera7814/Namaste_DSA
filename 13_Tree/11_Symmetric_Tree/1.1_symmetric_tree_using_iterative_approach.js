/*
    Symmetric Tree - Iterative Approach      Leetcode Problem - 101
    <--------------------------------->      <--------------------->

    Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).

    🔁 Example 1:

        🔸 Input: root = [1, 2, 2, 3, 4, 4, 3],  Output: true

    🔁 Example 2:

        🔸 Input: root = [1, 2, 2, null, 3, null, 3],  Output: false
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
