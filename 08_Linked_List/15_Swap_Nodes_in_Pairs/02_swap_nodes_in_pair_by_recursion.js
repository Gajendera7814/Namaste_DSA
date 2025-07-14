/*
    Swap Nodes in Pairs     Leetcode Problem - 24
    <----------------->     <-------------------->

    Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying 
    the values in the list's nodes (i.e., only nodes themselves may be changed.)


    Example 1:

        Input: head = [1, 2, 3, 4],  Output: [2, 1, 4, 3]

    Example 2:

        Input: head = [],  Output: []

    Example 3:

        Input: head = [1],  Output: [1]

    Example 4:

        Input: head = [1, 2, 3],  Output: [2, 1, 3]
*/

/* ✅ Step 1: Define ListNode class */
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
};

/* ✅ Step 2: Convert array → linked list */
const arrayToList = (arr) => {
    const dummy = new ListNode();
    let current = dummy;
    for (const num of arr) {
        current.next = new ListNode(num);
        current = current.next;
    }
    return dummy.next;
};

/* ✅ Step 3: Convert linked list → array (for printing result) */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};

/* ✅ Step 4: Swap Nodes in Pairs */
const swapPairs = (head) => {
    if (!head || !head.next) return head;

    let left = head;
    let right = head.next;

    left.next = swapPairs(right.next);
    right.next = left;

    return right;
};

const list = arrayToList([1, 2, 3, 4, 5, 6]);
const swapped = swapPairs(list);
console.log(listToArray(swapped));  /* Output: [2, 1, 4, 3, 6, 5] */
