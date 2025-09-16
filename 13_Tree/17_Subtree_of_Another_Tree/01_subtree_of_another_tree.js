/*
    Subtree of Another Tree     Leetcode Problem - 572
    <---------------------->    <--------------------->

    Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the 
    same structure and node values of subRoot and false otherwise.

    A subtree of a binary tree tree is a tree that consists of a node in tree and all of this node's descendants.
    The tree tree could also be considered as a subtree of itself.

    🔁 Example 1:

        🔸 Input: root = [3, 4, 5, 1, 2],  subRoot = [4, 1, 2]
        🔹 Output: true

    🔁 Example 2:

        🔸 Input: root = [3, 4, 5, 1, 2, null, null, null, null, 0],  subRoot = [4, 1, 2]
        🔹 Output: false
*/

/*
    ✅ Input:

        🔸 root = [3, 4, 5, 1, 2]
        🔸 subRoot = [4, 1, 2]

    🔁 Step 1 — Serialization of root Tree:

        We perform preorder traversal (Node → Left → Right), adding -# for null nodes.

        🌟 1. Start at root (3):

           🔹 Add -3

        🌟 2. Go to left child (4):

            🔹 Add -4

        🌟 3. Go to left child of 4 (1):

            🔹 Add -1

        🌟 4. Left and right children of 1 are null:

            🔹 Add -# twice.

        🌟 5. Go to right child of 4 (2):

            🔹 Add -2

        🌟 6. Left and right children of 2 are null:

            🔹 Add -# twice.

        🌟 7. Go to right child of 3 (5):

            🔹 Add -5

        🌟 8. Left and right children of 5 are null:

            🔹 Add -# twice.


        👉 Final hashRoot string: "-3-4-1-#-#-2-#-#-5-#-#"


    🔁 Step 2 — Serialization of subRoot Tree:

        🌟 1. Start at root (4):

            🔸 Add -4

        🌟 2. Go to left child (1):

            🔸 Add -1

        🌟 3. Left and right children of 1 are null:

            🔸 Add -# twice.

        🌟 4. Go to right child (2):

            🔸 Add -2

        🌟 5. Left and right children of 2 are null:

            🔸 Add -# twice.


        👉 Final hashSubRoot string: "-4-1-#-#-2-#-#"


    🔁 Step 3 — Substring Check:

        🔸 We check: hashRoot.includes(hashSubRoot)

        🔹 Does "-3-4-1-#-#-2-#-#-5-#-#" include "-4-1-#-#-2-#-#"?

        ✔️ Yes, it does.

    ✅ Final Output: true
*/

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
};

/* Function to check if subRoot is a subtree of root. */
const isSubtree = (root, subRoot) => {
    /* Serialize both trees into strings */
    let hashRoot = serialize(root);
    let hashSubRoot = serialize(subRoot);

    /* Check if the serialization of subRoot exists as a substring in root's serialization */
    return hashRoot.includes(hashSubRoot);
};

/* Helper function to serialize a tree using preorder traversal */
const serialize = (root) => {
    let hash = "";

    const traversal = (curr) => {
        if (!curr) {
            /* Mark null nodes to avoid false positives */
            hash += "-#";
            return;
        }

        /* Add current node's value with a separator */
        hash += "-" + curr.val;

        /* Recursively serialize left and right subtrees */
        traversal(curr.left);
        traversal(curr.right);
    }

    traversal(root);
    return hash;
};

/*
    ✅ Tree Structure Diagram:

    🌳 Main Tree: root = [3, 4, 5, 1, 2]

      3
     / \
    4   5
   / \
  1   2

    🌿 Subtree: subRoot = [4, 1, 2]

    4
   / \
  1   2

*/

/* Construct the main tree: [3, 4, 5, 1, 2] */
const root = new TreeNode(3);
root.left = new TreeNode(4);
root.right = new TreeNode(5);
root.left.left = new TreeNode(1);
root.left.right = new TreeNode(2);

/* Construct the subtree: [4, 1, 2] */
const subRoot = new TreeNode(4);
subRoot.left = new TreeNode(1);
subRoot.right = new TreeNode(2);

console.log(isSubtree(root, subRoot));  // Output: true

/*
    ⏱️ Time Complexity

        Let m = number of nodes in root
        Let n = number of nodes in subRoot

        🔸 Serialization of root: We visit every node of root once → O(m) time.

        🔸 Serialization of subRoot: We visit every node of subRoot once → O(n) time.

        🔸 Substring Check:

            🔹 Checking if hashSubRoot is a substring of hashRoot takes O(m + n) time using efficient algorithms (like KMP).
            🔹 In our implementation, since we use includes, the worst-case time is O(m * n) (naive substring search), 
               but in practice, modern engines optimize this.

        👉 So overall, the time complexity is: O(m + n) (for serialization) + O(m + n) (substring check using efficient algorithms)


    💾 Space Complexity

        🔸 Serialized strings:

            🔹 hashRoot: String of size O(m)
            🔹 hashSubRoot: String of size O(n)
                        
        🔸 Recursive call stack (during traversal):

            🔹 Maximum depth of recursion = height of the tree.
            🔹 In the worst case (skewed tree), height = O(m).

            So the space complexity is: O(m + n) for the serialized strings + O(h) for recursion stack.

            👉 So, total space complexity → O(m + n) (since h ≤ m).
*/

