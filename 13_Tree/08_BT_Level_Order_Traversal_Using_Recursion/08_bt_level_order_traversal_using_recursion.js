/*
    Binary Tree Level Order Traversal - Using Recursion    Leetcode Problem - 102
    <------------------------------------------------->    <--------------------->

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

const levelorder = (root) => {
    if(!root) return [];

    let ans = [];

    const traversal = (curr, level) => {
        if(!ans[level]) ans[level] = [];

        ans[level].push(curr.val);

        curr.left && traversal(curr.left, level + 1);
        curr.right && traversal(curr.right, level + 1);
    }
    traversal(root, 0);

    return ans;
};



/*<--------------------------------- Level Order Traversal Using Recursion --------------------------------->*/

/*
    ✅ Initial Tree Structure:

        3
      /   \
     9     20
          /  \
        15    7


    🔁 Step 1: Initialization

        ans = [];

        We call: traversal(root = 3, level = 0);


    🔁 Step 2: First Call — traversal(3, 0)

        🔸 ans[0] does not exist → initialize: ans[0] = []
        🔹 Add 3 → ans[0].push(3) → ans = [[3]]
        🔸 Recurse left: traversal(9, 1)
        🔹 Recurse right: traversal(20, 1)


    🔁 Step 3: Second Call — traversal(9, 1)

        🔸 ans[1] does not exist → initialize: ans[1] = []
        🔹 Add 9 → ans[1].push(9) → ans = [[3], [9]]
        🔸 9.left is null → no recursion
        🔹 9.right is null → no recursion

        👉 Return to previous call.


    🔁 Step 4: Third Call — traversal(20, 1)

        🔸 ans[1] already exists → use it.
        🔹 Add 20 → ans[1].push(20) → ans = [[3], [9, 20]]
        🔸 Recurse left: traversal(15, 2)
        🔹 Recurse right: traversal(7, 2)


    🔁 Step 5: Fourth Call — traversal(15, 2)

        🔸 ans[2] does not exist → initialize: ans[2] = []
        🔹 Add 15 → ans[2].push(15) → ans = [[3], [9, 20], [15]]
        🔸 15.left is null → no recursion
        🔹 15.right is null → no recursion

        👉 Return to previous call.


    🔁 Step 6: Fifth Call — traversal(7, 2)

        🔸 ans[2] already exists → use it.
        🔹 Add 7 → ans[2].push(7) → ans = [[3], [9, 20], [15, 7]]
        🔸 7.left is null → no recursion
        🔹 7.right is null → no recursion

        👉 Return to previous call.

    🔁 Step 7: Completion

        All recursive calls are complete.
        Final result: [[3], [9, 20], [15, 7]]

    ✅ Final Output: [[3], [9, 20], [15, 7]]


    ⚡ Key Insight

        🔸 The recursive function tracks the level as a parameter.
        🔹 At each call, the node’s value is placed in ans[level].
        🔸 This avoids using a queue but achieves the same result.
*/


class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
};

const levelOrder = (root) => {
    if(!root) return [];

    let ans = [];

    const traversal = (curr, level) => {
        if(!ans[level]) ans[level] = [];

        ans[level].push(curr.val);

        curr.left && traversal(curr.left, level + 1);
        curr.right && traversal(curr.right, level + 1);
    }
    traversal(root, 0);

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

        🔸 Every node is visited exactly once during the recursive traversal.
        🔸 At each node, we perform:

            🔹 A constant number of operations:

                🔸 Check if ans[level] exists, possibly initialize it → O(1)
                🔸 Push the value into ans[level] → O(1)
                🔸 Recurse left and right.

        👉 Thus, the total time complexity is: O(n)


    💾 Space Complexity

        1️⃣ Recursion Stack

            🔸 In the worst case (a skewed tree), the recursion depth is O(n).
            🔸 In a balanced tree, the maximum recursion depth is O(log n).

            So, worst-case recursion stack space: O(n).

        2️⃣ Output Array (ans)

            🔹 Stores all node values → O(n).

        3️⃣ Auxiliary Space

            🔸 No extra data structures are used except the recursion stack and ans.

        👉 Therefore, the total space complexity is: O(n)
*/
