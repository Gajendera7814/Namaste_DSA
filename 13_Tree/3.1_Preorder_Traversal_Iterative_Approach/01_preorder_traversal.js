/*
    Binary Tree Preorder Traversal -  Iterative Approach      Leetcode Problem - 144
    <--------------------------------------------------->     <--------------------->

    Given the root of a binary tree, return the preorder traversal of its nodes' values.

    🔁 Example 1:

        🔸 Input: root = [1, null, 2, 3],  Output: [1, 2, 3]

    🔁 Example 2:

        🔸 Input: root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9],  Output: [1, 2, 4, 5, 6, 7, 3, 8, 9]

    🔁 Example 3:

        🔸 Input: root = [],  Output: []

    🔁 Example 4:

        🔸 Input: root = [1],  Output: [1]
*/

/*
    ✅ Preorder Execution Order
    <-------------------------->

    👉 Root Node --→ Left Node --→ Right Node
*/

/*
    🎯 Approach
    <----------->

    🔸 If the tree is empty (root is null), return an empty array.
    
    🔸 Initialize a stack with the root node and an empty result array ans.
    
    🔹 While the stack is not empty:
    
        🔸 Pop the top node from the stack and add its value to ans.
        🔸 Push the right child first, then the left child (if they exist), so the left child is processed first.
    
    🔹 Return the result array ans.
*/

const preorderTraversal = (root) => {
    if (!root) return [];
    let ans = [];
    let stack = [root];

    while (stack.length) {
        let curr = stack.pop();
        ans.push(curr.val);                    /* Store Root */
        curr.right && stack.push(curr.right);  /* Right Sub Tree */
        curr.left && stack.push(curr.left);    /* Left Sub Tree */
    }
    return ans;
};



/*<------------------------------------------------------------------------------------------------------------->*/

/*
    🎯 Tree structure:

        1
       / \
      2   3
     / \    \
    4   5    8
       / \   /
      6   7 9


    ✅ Initial State

        ans = []
        stack = [1]

    🔍 Step-by-step

    🔁 1. Pop 1

        🔸 curr = 1
        🔹 ans = [1]
        🔸 Push right child (3), push left child (2) → stack = [3, 2]

    🔁 2. Pop 2

        🔸 curr = 2
        🔹 ans = [1, 2]
        🔸 Push right child (5), push left child (4) → stack = [3, 5, 4]

    🔁 3. Pop 4

        🔸 curr = 4
        🔹 ans = [1, 2, 4]
        🔸 4 has no children → stack = [3, 5]

    🔁 4. Pop 5

        🔸 curr = 5
        🔹 ans = [1, 2, 4, 5]
        🔸 Push right child (7), push left child (6) → stack = [3, 7, 6]

    🔁 5. Pop 6

        🔸 curr = 6
        🔹 ans = [1, 2, 4, 5, 6]
        🔸 No children → stack = [3, 7]

    🔁 6. Pop 7

        🔸 curr = 7
        🔹 ans = [1, 2, 4, 5, 6, 7]
        🔸 No children → stack = [3]

    🔁 7. Pop 3

        🔸 curr = 3
        🔹 ans = [1, 2, 4, 5, 6, 7, 3]
        🔸 Push right child (8), no left child → stack = [8]

    🔁 8. Pop 8

        🔸 curr = 8
        🔹 ans = [1, 2, 4, 5, 6, 7, 3, 8]
        🔸 Push left child (9) → stack = [9]

    🔁 9. Pop 9

        🔸 curr = 9
        🔹 ans = [1, 2, 4, 5, 6, 7, 3, 8, 9]
        🔸 No children → stack = []

    🎯 Final

        🔹 stack = [] → traversal ends
        🔹 Result: [1, 2, 4, 5, 6, 7, 3, 8, 9]

*/

class Node {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
};

const preOrderTraversal = (root) => {
    if (!root) return [];
    let ans = [];
    let stack = [root];

    while (stack.length) {
        let curr = stack.pop();
        ans.push(curr.data);                    /* Store Root */
        curr.right && stack.push(curr.right);   /* Right Sub Tree */
        curr.left && stack.push(curr.left);     /* Left Sub Tree */
    }
    return ans;
};

const root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);

root.left.left = new Node(4);
root.left.right = new Node(5);

root.right.right = new Node(8);

root.left.right.left = new Node(6);
root.left.right.right = new Node(7);

root.right.right.left = new Node(9);

const result = preOrderTraversal(root);
console.log(result); // Output: [1, 2, 4, 5, 6, 7, 3, 8, 9]


/*
    ⏱️ Time Complexity

        🔸 Each node is pushed and popped from the stack exactly once.
        🔸 Each node is visited once and added to ans.
        🔸 Therefore, the work per node is O(1).

        👉 Time Complexity = O(n)

    💾 Space Complexity

        🔸 Stack: In the worst case (skewed tree), the stack can hold up to O(n) nodes.

            🔸 In a balanced tree, it’s closer to O(h), where h = height of tree (O(log n) for balanced, O(n) for skewed).

        🔸 Answer array (ans): Stores all n node values → O(n).

        👉 Total space = O(n) (because ans dominates, even in the balanced case).
*/