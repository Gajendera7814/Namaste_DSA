/*
    Binary Tree Postorder Traversal - Iterative Approach - 1 Stacks     Leetcode Problem - 145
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

    🔸 Use a stack to simulate recursion.
    
    🔸 Traverse left subtree first, pushing nodes into the stack.

    🔸 Peek top node:

        🔹 If it has a right child not yet visited, traverse right subtree.
        🔸 Else, process the node (postorder: left → right → root).
    
    🔸 Track the last visited node to avoid revisiting right subtrees.
    
    🔸 Continue until all nodes are processed.
*/

var postorderTraversal = function(root) {
    let stack = [];
    let curr = root;
    let ans = [];
    let lastVisited = null;

    while(curr || stack.length) {  /* OR (curr != null || stack.lenght > 0) */
        /* Push all values to stack till i reach lastmost bottom. */
        while(curr) {
            stack.push(curr);
            curr = curr.left;
        }

        /* Peaking top element. */
        let peek = stack[stack.length - 1];

        /* If right exists & it is not the last visited. */
        if(peek.right && peek.right != lastVisited){
            curr = peek.right;
        } else {
            ans.push(peek.val);
            lastVisited = stack.pop();
        }
    }
    return ans;
};




/*<------------------------ Postorder Traversal → Iterative Approach → Using 1 Stacks ------------------------>*/

/*
    🎯 Tree:

        1
       / \
      2   3
     / \    \
    4   5    8
       / \   /
      6   7 9

    
    ✅ Key idea of code

        🔸 Go all the way left, pushing nodes onto stack.
        🔸 Then check the right child:

            🔹 If it exists and hasn’t been visited → go right.
            🔹 Else → pop and visit the node.

    ✅ Initial State

        🔸 curr = 1
        🔸 stack = []
        🔸 ans = []
        🔸 lastVisited = null


    👉 Step-by-step Execution

    🔁 1. Go left from 1 → 2 → 4

        🔹 stack = [1, 2, 4]
        🔹 curr = null (no more left)

    🔁 2. Peek = 4

        🔸 4 has no right child.
        🔸 So → visit 4

            🔹 ans = [4]
            🔹 lastVisited = 4
            🔹 stack = [1, 2]

    🔁 3. Peek = 2

        🔸 Right child = 5, not visited yet → go right

            🔹 curr = 5

    🔁 4. Go left from 5 → 6

            🔹 stack = [1, 2, 5, 6]
            🔹 curr = null

    🔁 5. Peek = 6

        🔸 No right child → visit 6

            🔹 ans = [4, 6]
            🔹 lastVisited = 6
            🔹 stack = [1, 2, 5]

    🔁 6. Peek = 5

        🔸 Right child = 7, not visited yet → go right

            🔹 curr = 7

    🔁 7. Go left from 7

            🔹 stack = [1, 2, 5, 7]
            🔹 curr = null

    🔁 8. Peek = 7

        🔸 No right child → visit 7

            🔹 ans = [4, 6, 7]
            🔹 lastVisited = 7
            🔹 stack = [1, 2, 5]

    🔁 9. Peek = 5

        🔸 Right child = 7 (already visited) → visit 5

            🔹 ans = [4, 6, 7, 5]
            🔹 lastVisited = 5
            🔹 stack = [1, 2]

    🔁 10. Peek = 2

        🔸 Right child = 5 (already visited) → visit 2

            🔹 ans = [4, 6, 7, 5, 2]
            🔹 lastVisited = 2
            🔹 stack = [1]

    🔁 11. Peek = 1

        🔸 Right child = 3, not visited yet → go right

            🔹 curr = 3

    🔁 12. Go left from 3

            🔹 stack = [1, 3]
            🔹 curr = null

    🔁 13. Peek = 3

        🔸 Right child = 8, not visited → go right

            🔹 curr = 8

    🔁 14. Go left from 8 → 9

            🔹 stack = [1, 3, 8, 9]
            🔹 curr = null

    🔁 15. Peek = 9

        🔸 No right child → visit 9

            🔹 ans = [4, 6, 7, 5, 2, 9]
            🔹 lastVisited = 9
            🔹 stack = [1, 3, 8]

    🔁 16. Peek = 8

        🔸 Right child = null → visit 8

            🔹 ans = [4, 6, 7, 5, 2, 9, 8]
            🔹 lastVisited = 8
            🔹 stack = [1, 3]

    🔁 17. Peek = 3

        🔸 Right child = 8 (visited) → visit 3

            🔹 ans = [4, 6, 7, 5, 2, 9, 8, 3]
            🔹 lastVisited = 3
            🔹 stack = [1]

    🔁 18. Peek = 1

        🔸 Right child = 3 (visited) → visit 1

            🔹 ans = [4, 6, 7, 5, 2, 9, 8, 3, 1]
            🔹 lastVisited = 1
            🔹 stack = []

    ✅ Final Answer: [4, 6, 7, 5, 2, 9, 8, 3, 1]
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
    let stack = [];
    let curr = root;
    let ans = [];
    let lastVisited = null;

    while(curr || stack.length) {  /* OR (curr != null || stack.lenght > 0) */
        /* Push all values to stack till i reach lastmost bottom. */
        while(curr) {
            stack.push(curr);
            curr = curr.left;
        }

        /* Peaking top element. */
        let peek = stack[stack.length - 1];

        /* If right exists & it is not the last visited. */
        if(peek.right && peek.right != lastVisited){
            curr = peek.right;
        } else {
            ans.push(peek.data);
            lastVisited = stack.pop();
        }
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

            🔸 Traversed down left once
            🔹 Pushed once into the stack
            🔸 Popped once from the stack
            🔹 Possibly checked against its right child

        👉 Every node is processed a constant number of times.

    So, total = O(N) where N = number of nodes.


    💾 Space Complexity

        1. Stack:

            🔸 At worst, it holds all nodes from root → deepest leaf (height of tree).
            🔹 That’s O(H) where H = height of tree.
            🔸 Worst case (skewed tree) → O(N)
            🔹 Best case (balanced tree) → O(log N)

        2. Answer array:

            🔹 Stores all N nodes → O(N).

        👉 Total = O(H + N)

        🔸 But since output itself requires O(N), we usually write:

    Space Complexity = O(N), with stack overhead O(H).
*/