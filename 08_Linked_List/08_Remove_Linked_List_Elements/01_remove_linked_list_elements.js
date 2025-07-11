/*
    Remove Linked List Elements    Leetcode Problem - 203
    <------------------------->    <--------------------->

    Given the head of a linked list and an integer val, remove all the nodes of the linked list that has Node.val == val,
    and return the new head.

    Example 1:

        Input: head = [1, 2, 6, 3, 4, 5, 6], val = 6
        Output: [1, 2, 3, 4, 5]

    Example 2:

        Input: head = [], val = 1, Output: []

    Example 3:

        Input: head = [7, 7, 7, 7], val = 7, Output: []
*/

/*
    💡 Concept of Sentinel Node:

        Whenever I need to delete a node from a linked list, the first thing that comes to mind is the "Sentinel Node" 
        (also known as a dummy node).

        1. It acts as a watcher for the next element in the list.
        2. It makes it easier to handle deletions from the very beginning (head) of the list, which can be tricky without it.

    🔗 Example:

    Original list:

        head → [1] → [2] → [6] → [3] → [4] → [5] → [6] → null

    With sentinel node added:

        sentinel (prev) → [] → [1] → [2] → [6] → [3] → [4] → [5] → [6] → null
        ↳ The sentinel node always starts before the head and helps manage edge cases smoothly.

        

    ✅ Input: remove all 6's from:
        
        head → [1] → [2] → [6] → [3] → [4] → [5] → [6] → null
        
        sentinel → [] → [1] → [2] → [6] → [3] → [4] → [5] → [6] → null
                    ↑    ↑
                   Prev  head
        

        We initialize: let prev = sentinel;

        Note:- At every iteration, we evaluate prev.next.


        🔁 Step-by-Step Dry Run:

            1️⃣ Check: prev = sentinel, prev.next = [1]

                1 !== 6 → keep it
                Move prev → [1]

            2️⃣ Check: prev = [1], prev.next = [2]

                2 !== 6 → keep it
                Move prev → [2]

            3️⃣ Check: prev = [2], prev.next = [6]

                6 === val → delete it
                → prev.next = prev.next.next
                → skip [6], now list is:

                sentinel → [] → [1] → [2] → [3] → [4] → [5] → [6] → null

                prev remains at [2] (we don't move forward yet)

            4️⃣ Check: prev = [2], prev.next = [3]

                3 !== 6 → keep it
                Move prev → [3]

            5️⃣ Check: prev = [3], prev.next = [4]

                4 !== 6 → keep it
                Move prev → [4]

            6️⃣ Check: prev = [4], prev.next = [5]

                5 !== 6 → keep it
                Move prev → [5]

            7️⃣ Check: prev = [5], prev.next = [6]

                6 === val → delete it
                → prev.next = prev.next.next
                → now list is:

                sentinel → [] → [1] → [2] → [3] → [4] → [5] → null
                
                prev stays at [5]

        ✅ Final Linked List: head → [1] → [2] → [3] → [4] → [5] → null
        
        🔚 Output: [1, 2, 3, 4, 5]
*/


/* Step 1: Define the ListNode class
   This class represents each node in the singly linked list.
   Each node contains a value (val) and a pointer to the next node (next).
*/
class ListNode {
    constructor(val, next) {
        this.val = val;
        this.next = next;
    }
};


/* Step 2: Convert array → linked list
   This helper function takes a normal array and converts it into a linked list of ListNodes.
   We use a dummy node to simplify linking.
*/
const arrayToList = (arr) => {
    let dummy = new ListNode();  /* Dummy node to start the list */
    let current = dummy;
    for (let num of arr) {
        current.next = new ListNode(num);  /* Create a new node and link it */
        current = current.next;  /* Move forward */
    }
    return dummy.next;  /* Return head of the actual list (skipping dummy) */
};


/* Step 3: Convert linked list → array
   This function helps visualize the result by converting a linked list back to a normal array.
*/
const listToArray = (head) => {
    let result = [];
    while (head) {
        result.push(head.val);  /* Collect value */
        head = head.next;  /* Move to next node */
    }
    return result;
};


/* Step 4: Main logic to remove elements
   This function removes all nodes from the list that have a value equal to val.
   A sentinel (dummy) node is used to handle edge cases like removing the head.
*/
const removeElements = (head, val) => {
    let sentinalNode = new ListNode();  /* Dummy node to handle edge cases */
    sentinalNode.next = head;
    let prev = sentinalNode;

    while (prev && prev.next) {
        if (prev.next.val === val) {
            /* Skip the current node */
            prev.next = prev.next.next;
        } else {
            /* Move forward */
            prev = prev.next;
        }
    }

    return sentinalNode.next; /* Return the new head of the list */
};
const inputList = arrayToList([1, 2, 6, 3, 4, 5, 6]);
const resultList = removeElements(inputList, 6);
console.log(listToArray(resultList)); /* Expected Output: [1, 2, 3, 4, 5] */


/*
    ⏱️ Time Complexity: O(n), n is the number of nodes in the linked list.

        - We traverse the list once, node by node.
        - Each node is visited exactly once.
        - Even if some nodes are skipped (i.e. removed), the pointer moves only once per node.

        ✅ Time Complexity: O(n)


    🧠 Space Complexity: O(1) (constant)

        We use:

        - A dummy (sentinel) node.
        - A pointer prev.

    ❗ Note:

    If you're also counting helper functions like arrayToList or listToArray:

    arrayToList → O(n) time, O(n) space (to create n nodes)
    listToArray → O(n) time, O(n) space (to store output array)
    But removeElements itself is O(n) time and O(1) space.
*/