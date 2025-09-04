/*
    Binary Tree Postorder Traversal - Iterative Approach - 2 Stacks     Leetcode Problem - 145
    <------------------------------------------------------------->     <--------------------->

    Given the root of a binary tree, return the postorder traversal of its nodes' values.

    🔁 Example 1:

        🔸 Input: root = [1, null, 2, 3],  Output: [3, 2, 1]

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9],  Output: [4, 6, 7, 5, 2, 9, 8, 3, 1]

    🔁 Example 3:

        🔸 Input: root = [],  Output: []

    🔁 Example 4:

        🔸 Input: root = [1],  Output: [1]
*/


/*
    ✅ Postorder Execution Order
    <--------------------------->

    👉 Postorder = Left → Right → Root
*/


/*
    🎯 Approach
    <----------->

    🔸 Use two stacks: s1 for processing nodes and s2 for storing them in reverse postorder.
    
        🔹 Push root to s1.
    
    🔸 While s1 is not empty:

        🔹 Pop from s1, push to s2.
        🔸 Push left child (if any) to s1.
        🔹 Push right child (if any) to s1.
    
    🔸 After processing, pop from s2 and store node values in ans (this gives postorder).
*/


var postorderTraversal = function(root) {
    if (!root) return [];

    let stack1 = [root];
    let stack2 = [];

    while (stack1.length) {
        let curr = stack1.pop();
        stack2.push(curr);

        if (curr.left) stack1.push(curr.left);
        if (curr.right) stack1.push(curr.right);
    }

    let ans = [];
    while (stack2.length) {
        ans.push(stack2.pop().val);
    }

    return ans;
};




/*<------------------------ Postorder Traversal → Iterative Approach → Using 2 Stacks ------------------------>*/

/*
    🎯 Tree:

        1
       / \
      2   3
     / \    \
    4   5    8
       / \   /
      6   7 9

    
    ✅ Initial state

        curr   = -
        stack1 = [1]
        stack2 = []

    🔁 Step-by-step dry run

        | Iteration | curr | stack1 (after pop/push) | stack2 (after push)          |
        |-----------|------|-------------------------|------------------------------|
        | 1         | 1    |  [2, 3]                 |  [1]                         |
        | 2         | 3    |  [2, 8]                 |  [1, 3]                      |
        | 3         | 8    |  [2, 9]                 |  [1, 3, 8]                   |
        | 4         | 9    |  [2]                    |  [1, 3, 8, 9]                |
        | 5         | 2    |  [4, 5]                 |  [1, 3, 8, 9, 2]             |
        | 6         | 5    |  [4, 6, 7]              |  [1, 3, 8, 9, 2, 5]          |
        | 7         | 7    |  [4, 6]                 |  [1, 3, 8, 9, 2, 5, 7]       |
        | 8         | 6    |  [4]                    |  [1, 3, 8, 9, 2, 5, 7, 6]    |
        | 9         | 4    |  []                     |  [1, 3, 8, 9, 2, 5, 7, 6, 4] |


    👉 Final phase (popping from stack2):

        🔸 stack2 = [1, 3, 8, 9, 2, 5, 7, 6, 4]

        Reverse stack2 → 🔹 result = [4, 6, 7, 5, 2, 9, 8, 3, 1]
*/

/* Node structure for the binary tree */
class Node {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

/* Postorder Traversal (Left -> Right -> Root) */
const postOrderTraversal = (root) => {
    if (!root) return [];

    let stack1 = [root];
    let stack2 = [];

    while (stack1.length) {
        let curr = stack1.pop();
        stack2.push(curr);

        if (curr.left) stack1.push(curr.left);
        if (curr.right) stack1.push(curr.right);
    }

    let ans = [];
    while (stack2.length) {
        ans.push(stack2.pop().data);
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

const result = postOrderTraversal(root);
console.log(result); // Output: [4, 6, 7, 5, 2, 9, 8, 3, 1]

/*
    ⏱️ Time Complexity

        1. Each node is:

            🔸 Pushed once into stack1
            🔹 Popped once from stack1
            🔸 Pushed once into stack2
            🔹 Popped once from stack2
            🔸 Added once to result array

        So, each node is processed a constant number of times → O(1) work per node.

    👉 For N nodes → O(N)


    💾 Space Complexity

        1. Stack1 and Stack2:

            🔸 In the worst case (e.g., skewed tree), both stacks together can hold O(N) nodes.
            🔹 They don’t hold more than 2N nodes total, which is still O(N).

        2. Result array:

            🔹 Stores all N nodes → O(N).

        👉 Overall space → O(N) + O(N) = O(N)
*/