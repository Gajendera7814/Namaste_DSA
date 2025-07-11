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
    🔍 Dry Run Input: [1, 2, 6, 3, 4, 5, 6], val = 6

    Let’s go step-by-step through the loop:

    1. Linked list: 1 -> 2 -> 6 -> 3 -> 4 -> 5 -> 6
    2. prev = dummy (-> 1)
    3. prev.next.val = 1 ≠ 6 → move prev
    4. prev.next.val = 2 ≠ 6 → move prev
    5. prev.next.val = 6 == val → remove node with 6: skip to 3
    6. prev.next.val = 3 ≠ 6 → move prev
    7. prev.next.val = 4 ≠ 6 → move prev
    8. prev.next.val = 5 ≠ 6 → move prev
    9. prev.next.val = 6 == val → remove node with 6: skip to null
    10. Done.

    Final linked list: 1 -> 2 -> 3 -> 4 -> 5 → Output: [1, 2, 3, 4, 5]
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