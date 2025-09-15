/*
    Binary Tree Zigzag Level Order Traversal     Leetcode Problem - 103
    <-------------------------------------->     <--------------------->

    Given the root of a binary tree, return the zigzag level order traversal of its nodes' values. 
    (i.e., from left to right, then right to left for the next level and alternate between).

    🔁 Example 1:

        🔸 Input: root = [3, 9, 20, null, null, 15, 7],  Output: [[3], [20, 9], [15, 7]]

    🔁 Example 2:

        🔸 Input: root = [1],  Output: [[1]]

    🔁 Example 3:

        🔸 Input: root = [],  Output: []
*/

/*
    🎯 Using Bottom Up Approach
    <--------------------------->

    🔸 Use a Queue (q) for level-order traversal (BFS).

    🔸 Track the current level (level) to know the direction:
    
        🔹 Even levels: Left to Right → use push().
        🔹 Odd levels: Right to Left → use unshift() to insert at the beginning.
    
    🔸 For each level:

        🔹 Process all nodes in the current level (levelSize).
        🔹 Collect their values in levelArr.
        🔹 Add their children to the queue.
        🔹 After processing the level, push levelArr to ans and increase level.
        🔹 Return the final result array ans.
*/

/*
    Let’s perform a step-by-step dry run of the code for this input tree:

    ✅ Input Tree:

       3
      / \
     9  20
        / \
       15  7


    ✅ Initialization:

        🔸 queue = [3]
        🔸 ans = []
        🔸 level = 0

    🔁 Step 1: Process Level 0

        🔹 levelSize = queue.length = 1
        🔹 Initialize levelArr = []

        👉 Iteration i = 0:

            🔸 curr = queue.shift() → curr = 3, now queue = []
            🔸 Since level % 2 === 0 → even level → push curr.val = 3 to levelArr:
            
                → levelArr = [3]

            🔸 Add children to queue:

                🔹 curr.left = 9 → queue.push(9)
                🔹 curr.right = 20 → queue.push(20)
                   
                    Now, queue = [9, 20]

            🔸 After the for-loop:

                🔹 ans.push([3]) → ans = [[3]]
                🔹 Increment level → level = 1


    🔁 Step 2: Process Level 1

        🔹 levelSize = queue.length = 2
        🔹 Initialize levelArr = []

        👉 Iteration i = 0:

            🔸 curr = queue.shift() → curr = 9, now queue = [20]
            🔸 Since level % 2 === 1 → odd level → unshift curr.val = 9 to levelArr:
                
                → levelArr = [9]

            🔸 Add children to queue:

                🔹 curr.left = null → do nothing
                🔹 curr.right = null → do nothing

                    🌟 queue = [20]


        👉 Iteration i = 1:

            🔸 curr = queue.shift() → curr = 20, now queue = []
            🔸 Since level % 2 === 1 → odd level → unshift curr.val = 20 to levelArr:
                
                → levelArr = [20, 9]

            🔸 Add children to queue:

                🔹 curr.left = 15 → queue.push(15)
                🔹 curr.right = 7 → queue.push(7)
                    
                    🌟 Now, queue = [15, 7]

            🔸 After the for-loop:

                🔹 ans.push([20, 9]) → ans = [[3], [20, 9]]
                🔹 Increment level → level = 2


    🔁 Step 3: Process Level 2

        🔸 levelSize = queue.length = 2
        🔸 Initialize levelArr = []

        👉 Iteration i = 0:

            🔸 curr = queue.shift() → curr = 15, now queue = [7]
            🔸 Since level % 2 === 0 → even level → push curr.val = 15 to levelArr:

                → levelArr = [15]

            🔸 Add children to queue:

                🔹 curr.left = null → do nothing
                🔹 curr.right = null → do nothing

                    🌟 queue = [7]

        
        👉 Iteration i = 1:

            🔸 curr = queue.shift() → curr = 7, now queue = []
            🔸 Since level % 2 === 0 → even level → push curr.val = 7 to levelArr:

                → levelArr = [15, 7]

            🔸 Add children to queue:

                🔹 curr.left = null → do nothing
                🔹 curr.right = null → do nothing

                    🌟 queue = []

            🔸 After the for-loop:

                🔹 ans.push([15, 7]) → ans = [[3], [20, 9], [15, 7]]
                🔹 Increment level → level = 3


    🔁 Step 4: Queue is Empty

        🔸 The while (queue.length) condition fails → exit loop.

    ✅ Final Output: [[3], [20, 9], [15, 7]]
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

const zigzagLevelOrder = (root) => {
    /* Edge case: if tree is empty, return empty array. */
    if (!root) return [];

    let ans = [];        /* Final result array */
    let queue = [root];  /* Initialize queue with root for BFS traversal */
    let level = 0;       /* Track current level number (to determine zigzag order) */

    while (queue.length) {
        let levelArr = [];              /* Store nodes' values of current level */
        let levelSize = queue.length;   /* Number of nodes at current level */

        for (let i = 0; i < levelSize; i++) {
            let curr = queue.shift();  /* Remove node from front of queue */

            /* 
                Zigzag order: 
                    Even level → push to end (left-to-right)
                    Odd level → unshift to front (right-to-left) 
            */

            if (level % 2 === 0) {
                levelArr.push(curr.val);
            } else {
                levelArr.unshift(curr.val);
            }

            /* Add child nodes to queue for next level processing */
            if (curr.left) queue.push(curr.left);
            if (curr.right) queue.push(curr.right);
        }

        ans.push(levelArr);  /* Add current level's result to final output */
        level++;             /* Move to next level */
    }

    return ans;
};

/*
    ✅ Tree Structure Diagram:

      3
     / \
    9  20
       / \
      15  7
*/

const root = new TreeNode(3);
root.left = new TreeNode(9);
root.right = new TreeNode(20);
root.right.left = new TreeNode(15);
root.right.right = new TreeNode(7);

console.log(zigzagLevelOrder(root)); /* Output: [[3], [20, 9], [15, 7]] */


/*
    ⏱️ Time Complexity

        We traverse each node exactly once using a Breadth-First Search (BFS).

        🔸 For each node, we:

            🔹 Pop it from the queue → O(1)
            🔹 Add its children to the queue → O(1)
            🔹 Add its value to the current levelArr → O(1) or O(k) in case of unshift().

        🔸 Important note about unshift():

            🔹 In the worst case, unshift() takes O(k) time, where k is the number of elements already in levelArr.
            🔹 Across the whole tree, the total number of unshift() calls is proportional to the number of nodes, 
               and the average cost is bounded by O(n) overall.

        🔸 Every node is visited exactly once.

        👉 Therefore, the total time complexity is: O(n), where n is the number of nodes in the tree.


    💾 Space Complexity

        🔸 The queue stores at most the number of nodes at the largest level of the tree.
            
        🔸 In the worst case (balanced tree), the maximum number of nodes in a level is roughly n/2 → O(n).

        🔸 The ans array stores all node values → O(n).

        👉 Therefore, space complexity is: O(h) recursion stack space (h = tree height)
*/