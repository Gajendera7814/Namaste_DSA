/*
    Binary Tree Level Order Traversal - (Iterative Approach) Using Queue    Leetcode Problem - 102
    <------------------------------------------------------------------>    <--------------------->

    Given the root of a binary tree, return the level order traversal of its nodes' values. 
    (i.e - from left to right, level by level).

    🔁 Example 1:

        🔸 Input: root = [3, 9, 20, null, null, 15, 7]
        🔹 Output: [[3], [9, 20], [15, 7]]

    🔁 Example 2:

        🔸 Input: root = [1]
        🔹 Output: [[1]]

    🔁 Example 3:

        🔸 Input: root = []
        🔹 Output: []
*/

/*
    🎯 Basis Level Order Traversal
    <----------------------------->

    🔸 Input: root = [3, 9, 20, null, null, 15, 7],  Output: [3, 9, 20, 15, 7]

    const levelorder = (root) => {
        if (!root) return [];

        let queue = [root];
        let ans = [];

        while (queue.length) {
            let curr = queue.shift();

            curr.left && queue.push(curr.left);
            curr.right && queue.push(curr.right);
            ans.push(curr.val);
        }
        return ans;
    };
*/

const levelorder = (root) => {
    if (!root) return [];

    let queue = [root];
    let ans = [];

    while (queue.length) {
        let levelArr = [];
        let levelSize = queue.length;

        for (let i = 0; i < levelSize; i++) {
            let curr = queue.shift();

            curr.left && queue.push(curr.left);
            curr.right && queue.push(curr.right);
            levelArr.push(curr.val);
        }
        ans.push(levelArr);
    }
    return ans;
};




/*<-------------------------- Level Order Traversal (Iterative Approach) Using Queue -------------------------->*/

/*
    ✅ Initial Tree Structure:

        3
      /   \
     9     20
          /  \
        15    7


    ✅ Step 1: Initialization

        🔸 queue = [3];
        🔸 ans = [];


    ✅ Step 2: First Iteration of while (queue.length) Loop

        🔸 levelSize = queue.length = 1
        🔸 Initialize levelArr = []

        🔁 For loop (i = 0):

            🔹 curr = queue.shift() → curr = 3
            🔹 curr.left → 9, so queue.push(9)
            🔹 curr.right → 20, so queue.push(20)
            🔹 levelArr.push(3)

            Now:

            🔸 queue = [9, 20];
            🔸 levelArr = [3];
            
            👉 End of first while iteration:

            ans = [[3]];
        

    ✅ Step 3: Second Iteration of while (queue.length) Loop

        🔸 levelSize = queue.length = 2
        🔸 Initialize levelArr = []

        🔁 For loop (i = 0):

            🔹 curr = queue.shift() → curr = 9
            🔹 curr.left → null → skip
            🔹 curr.right → null → skip
            🔹 levelArr.push(9)

        🔁 For loop (i = 1):

            🔹 curr = queue.shift() → curr = 20
            🔹 curr.left → 15, so queue.push(15)
            🔹 curr.right → 7, so queue.push(7)
            🔹 levelArr.push(20)

            Now:

            🔸 queue = [15, 7];
            🔸 levelArr = [9, 20];
            
            👉 End of second while iteration:

            ans = [[3], [9, 20]];
    

    ✅ Step 4: Third Iteration of while (queue.length) Loop

        🔸 levelSize = queue.length = 2
        🔸 Initialize levelArr = []

        🔁 For loop (i = 0):

            🔹 curr = queue.shift() → curr = 15
            🔹 curr.left → null → skip
            🔹 curr.right → null → skip
            🔹 levelArr.push(15)

        🔁 For loop (i = 1):

            🔹 curr = queue.shift() → curr = 7
            🔹 curr.left → null → skip
            🔹 curr.right → null → skip
            🔹 levelArr.push(7)

            Now:

            🔸 queue = [];
            🔸 levelArr = [15, 7];
        
            👉 End of third while iteration:

            ans = [[3], [9, 20], [15, 7]];
        

    ✅ Step 5: Termination

        🔸 queue.length is now 0, so the loop terminates.
        🔹 Final answer returned: [[3], [9, 20], [15, 7]]

    ✅ Final Output: [[3], [9, 20], [15, 7]]
*/

class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
};

const levelOrder = (root) => {
    if (!root) return [];

    let queue = [root];
    let ans = [];

    while (queue.length) {
        let levelArr = [];
        let levelSize = queue.length;

        for (let i = 0; i < levelSize; i++) {
            let curr = queue.shift();

            curr.left && queue.push(curr.left);
            curr.right && queue.push(curr.right);
            levelArr.push(curr.val);
        }
        ans.push(levelArr);
    }
    return ans;
};

/*
    🎯 Example binary tree:
    <----------------------->

      3
     / \
    9  20
       /  \
      15   7
*/

let root = new TreeNode(3);
root.left = new TreeNode(9);
root.right = new TreeNode(20);
root.right.left = new TreeNode(15);
root.right.right = new TreeNode(7);

console.log(levelorder(root)); // Output: [[3], [9, 20], [15, 7]]

/*
    ⏱️ Time Complexity

        Let n be the number of nodes in the binary tree.

        🔸 Every node is visited exactly once when dequeued from the queue.
        🔹 For each node, the operations (checking children, pushing to the queue, adding to levelArr) are O(1).

        👉 Therefore, the total time complexity is: O(n)


    💾 Space Complexity

            🔸 The queue stores up to O(n) nodes in the worst case.
                
                🔹 In a perfectly balanced binary tree, the last level holds about n/2 nodes, which dominates space usage.

            🔸 The ans array stores all node values: also O(n) space.

        👉 Therefore, the total space complexity is: O(n)
*/