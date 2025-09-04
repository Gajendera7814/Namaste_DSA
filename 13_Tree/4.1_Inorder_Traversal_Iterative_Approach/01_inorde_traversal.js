/*
    Binary Tree Inorder Traversal - Iterative Approach     Leetcode Problem - 94
    <------------------------------------------------>     <--------------------->

    Given the root of a binary tree, return the inorder traversal of its nodes' values.

    🔁 Example 1:

        🔸 Input: root = [1, null, 2, 3],  Output: [1, 3, 2]

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]
           Output: [4, 2, 6, 5, 7, 1, 3, 9, 8]

    🔁 Example 3:

        🔸 Input: root = [],  Output: []

    🔁 Example 4:

        🔸 Input: root = [1],  Output: [1]
*/

/*
    ✅ Inorder Execution Order
    <------------------------->

    👉 Left Node --→ Root Node --→ Right Node
*/

/*
    🎯 Approach
    <----------->

    🔸 An empty stack to simulate recursion.
    
    🔹 A pointer curr starting at root.
    
    🔸 Traverse Left: Keep pushing nodes to the stack while moving to the left child.

    🔹 Visit Node:
    
        🔸 When no more left nodes, pop from the stack.
        🔸 Add the node’s value to the result array ans.
    
    🔸 Traverse Right: Move curr to the right child and repeat.
*/

const inorderTraversal = (root) => {
    let ans = [];
    let stack = [];
    let curr = root;

    while (curr != null || stack.length > 0) { /* OR --> while (curr || curr.length) */
        while (curr != null) {
            stack.push(curr);
            curr = curr.left;
        }
        curr = stack.pop();
        ans.push(curr.val);
        curr = curr.right;
    }

    return ans;
};




/*<---------------------------------- Inorder Traversal - Iterative Approach ---------------------------------->*/

/* Node structure for the binary tree */
class Node {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

/* Inorder Traversal (Left -> Root -> Right) */
const inOrderTraversal = (root) => {
    let ans = [];
    let stack = [];
    let curr = root;

    while (curr !== null || stack.length > 0) {
        while (curr !== null) {
            stack.push(curr);
            curr = curr.left;
        }
        curr = stack.pop();
        ans.push(curr.data);
        curr = curr.right;
    }

    return ans;
};

/* Manually creating the sample binary tree
        1
       / \
      2   3
     / \    \
    4   5    8
       / \   /
      6   7 9
*/

const root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);

root.left.left = new Node(4);
root.left.right = new Node(5);

root.right.right = new Node(8);

root.left.right.left = new Node(6);
root.left.right.right = new Node(7);

root.right.right.left = new Node(9);

const result = inOrderTraversal(root);
console.log(result); // ✅ Output: [4, 2, 6, 5, 7, 1, 3, 9, 8]

