/*
    Rotate List     Leetcode Problem - 62
    <--------->     <-------------------->

    Given the head of a linked list, rotate the list to the right by k places.

    Example 1:

        Input: head = [1, 2, 3, 4, 5], k = 2
        Output: [4, 5, 1, 2, 3]

    Example 2:

        Input: head = [0, 1, 2], k = 4
        Output: [2, 0, 1]
*/


/*
    💡 Problem Statement

    > Given a singly linked list, rotate the list to the right by k places.

    🧠 Intuition Behind the Approach

        To rotate a linked list to the right by k steps means:

        > Move the last k nodes to the front of the list.

        For example:
    
        Input:  [1, 2, 3, 4, 5], k = 2  
        Output: [4, 5, 1, 2, 3]
    

    🔧 Key Observations

        1. Rotating the list k times is equivalent to:

            - Cutting the list at the (length - k)-th position
            - Reconnecting the second half in front of the first half

        2. To simplify this, we:

            - Make the list circular temporarily
            - Break the loop at the right position


    🪜 Step-by-Step Approach

        ✅ 1. Measure the length of the list

            - Helps in optimizing rotations (k % length)
            - Helps in finding the new tail node

        ✅ 2. Make it a circular linked list

            - Connect the last node to the head
            - This allows smooth traversal even when rotating beyond list end

        ✅ 3. Calculate the new tail

            - New tail is at position (length - k % length)
            - Move that many steps from the head

        ✅ 4. Break the loop and return new head

            - Set newTail.next = null
            - Return newHead = newTail.next

    🔄 Why This Approach Works

        ✅ It avoids unnecessary k traversals — by doing k % length.

        ✅ It uses constant space (in-place modification).

        ✅ It works for any size of k — large or small — because of modular arithmetic.
*/


/*
    Input: [1, 2, 3, 4, 5], k = 2

    We will rotate the list to the right by 2 places, resulting in Output: [4, 5, 1, 2, 3]
    
    ✅ Step 0: Convert Input to Linked List

        The list becomes: head → 1 → 2 → 3 → 4 → 5 → null


    ✅ Step 1: Edge Case Check

        if (!head || !head.next) return head;

        We skip this because the list has more than 1 node.


    ✅ Step 2: Find Length & Last Node

        let length = 1;
        let curr = head;
        while (curr.next) {
            curr = curr.next;
            length++;
        }


        Loop:

        curr → 2, length = 2
        curr → 3, length = 3
        curr → 4, length = 4
        curr → 5, length = 5

        Now:

        length = 5
        curr is pointing to last node (5)


    ✅ Step 3: Connect Tail to Head (Make it Circular)

        curr.next = head;

        Now the list is:
    
            1 → 2 → 3 → 4 → 5 ┐
            ↑                 ↓
            ←←←←←←←←←←←←←←←←←←←
    

        List becomes a circular linked list.


    ✅ Step 4: Normalize k

        k = k % length;  --->  k = 2 % 5 = 2
    

        We rotate by 2 steps (no full loop).


    ✅ Step 5: Find New Tail (length - k steps from head)

        let stepsToNewTail = length - k;  --->  5 - 2 = 3
        let newTail = head;
        for (let i = 1; i < stepsToNewTail; i++) {
            newTail = newTail.next;
        }
    

        Walk 2 steps from head (we start at 1):

        Step 1: newTail → 2
        Step 2: newTail → 3

        New tail is node with value 3
        New head is newTail.next → 4


    ✅ Step 6: Break the Circle

        let newHead = newTail.next;
        newTail.next = null;
        

        Now the list is: 4 → 5 → 1 → 2 → 3 → null
        ✅ Final Output: [4, 5, 1, 2, 3]
*/

/* Define ListNode class */
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
};

/* Convert array → linked list */
const arrayToList = (arr) => {
    const dummy = new ListNode();
    let current = dummy;
    for (const num of arr) {
        current.next = new ListNode(num);
        current = current.next;
    }
    return dummy.next;
};

/* Convert linked list → array (for output viewing) */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};

/* 🔄 Rotate Linked List Right by k steps */
const rotateRight = (head, k) => {
    /* Edge case: empty list or single node */
    if (!head || !head.next) return head;

    /* 🔢 Step 1: Calculate the length of the list */
    let length = 1;
    let curr = head;
    while (curr.next) {
        curr = curr.next;
        length++;
    }

    /* 🔄 Step 2: Make the list circular */
    curr.next = head;

    /* 🎯 Step 3: Normalize k to avoid full cycles */
    k = k % length;

    /* 🚶 Step 4: Move to the new tail: (length - k) steps from current */
    let stepsToNewTail = length - k;
    let newTail = head;
    for (let i = 1; i < stepsToNewTail; i++) {
        newTail = newTail.next;
    }

    /* 🔚 Step 5: Break the cycle and set the new head */
    let newHead = newTail.next;
    newTail.next = null;

    return newHead;
};
const list = arrayToList([1, 2, 3, 4, 5]);
const rotated = rotateRight(list, 2);
console.log(listToArray(rotated)); /* Output: [4, 5, 1, 2, 3] */


/*
    ✅ Time Complexity: O(n),  Where n is the number of nodes in the linked list.

        Why?

        1. Finding the length:

            - One full pass through the list → O(n)

        2. Connecting last node to head (circular):

            - Constant time → O(1)

        3. Finding the new tail (length - k steps):

            - Up to n steps → O(n)

        4. Breaking the loop and setting new head:

            - Constant time → O(1)

    🧠 Even though we traverse parts of the list multiple times, it's all linear, so:

    ✅ Total Time = O(n)


    ✅ Space Complexity: O(1)

        Why?

        - No additional data structures are used.
        - Only a few pointer variables (curr, newTail, newHead, etc.)

    > ✅ Auxiliary Space = Constant = O(1)
*/