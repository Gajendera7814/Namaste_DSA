/*
    Remove Duplicates from Sorted List    Leetcode Problem - 83
    <-------------------------------->    <------------------->

    Given the head of a sorted linked list, delete all duplicates such that each element appears only once.
    Return the linked list sorted as well.

    Example 1:

        Input: head = [1, 1, 2],  Output: [1, 2]

    Example 2:

        Input: head = [1, 1, 2, 3, 3],  Output: [1, 2, 3]
*/

/*
    Input: [1, 1, 2, 3, 3]

    ✅ Initial Setup

        The input list is converted from an array to a linked list using:

            const inputList = arrayToList([1, 1, 2, 3, 3]);

        The linked list becomes:

        head → [1] → [1] → [2] → [3] → [3] → null


    🔍 Dry Run: Step-by-Step

        📍 Initial Pointers: curr → [1] → [1] → [2] → [3] → [3] → null

        🔁 Iteration 1:

            curr.val = 1
            curr.next.val = 1

            ✅ Values are equal → duplicate found
            → curr.next = curr.next.next
            → Skip [1]

            List becomes:

            [1] → [2] → [3] → [3] → null
            curr → [1]
            

        🔁 Iteration 2:

            curr.val = 1
            curr.next.val = 2

            ❌ Not equal → move forward
            → curr = curr.next

            curr → [2]
            

        🔁 Iteration 3:

            curr.val = 2
            curr.next.val = 3

            ❌ Not equal → move forward
            → curr = curr.next
            
            curr → [3]
            

        🔁 Iteration 4:

            curr.val = 3
            curr.next.val = 3

            ✅ Duplicate found
            → curr.next = curr.next.next
            → Skip [3]

            List becomes:
            
            [1] → [2] → [3] → null
            curr → [3]
            

        🔁 Iteration 5:

            curr.next = null → loop exits
            ✅ Final Linked List: head → [1] → [2] → [3] → null

    📤 Output: [1, 2, 3]
*/


/* Define ListNode class */
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
};


/* Convert array to linked list */
const arrayToList = (arr) => {
    const dummy = new ListNode();
    let current = dummy;
    for (const num of arr) {
        current.next = new ListNode(num);
        current = current.next;
    }
    return dummy.next;
};


/* Convert linked list back to array */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};


/* Remove duplicates from sorted list */
const deleteDuplicates = (head) => {
    let curr = head;

    while (curr && curr.next) {
        if (curr.val === curr.next.val) {
            curr.next = curr.next.next; /* Skip duplicate */
        } else {
            curr = curr.next; /* Move forward */
        }
    }
    return head;
};
const inputList = arrayToList([1, 1, 2, 3, 3]);
const resultList = deleteDuplicates(inputList);
console.log(listToArray(resultList)); /* Output: [1, 2, 3] */

console.log(listToArray(deleteDuplicates(arrayToList([1, 1, 2])))); /* Output: [1, 2] */

/*
    ⏱️ Time Complexity: O(n), Where n = number of nodes in the linked list

        - You traverse the list once using curr
        - For each node, you either:
            - move to the next node (curr = curr.next)
            - or skip a duplicate (curr.next = curr.next.next)

        Even if you skip nodes (when duplicates are found), each node is visited at most once.

    🧠 Space Complexity: O(1)

        - No extra data structures are used
        - Only a few pointer variables (curr, head) are declared
*/