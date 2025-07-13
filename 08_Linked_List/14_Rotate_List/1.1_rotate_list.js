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
    ✅ Input: arrayToList([1, 2, 3, 4, 5]), k = 2

    Which means: head → 1 → 2 → 3 → 4 → 5 → null


    🔄 Step-by-Step Dry Run with Comments:

    🛑 Edge Case:

        if (!head || !head.next) return head;


    ✔️ List is not empty and has more than one node → continue


    🔢 Step 1: Calculate Length of List

        let length = 0;
        let curr = head;
        while (curr) {
            curr = curr.next;
            length++;
        }


        Loop walkthrough:

        * curr = 1 → length = 1
        * curr = 2 → length = 2
        * curr = 3 → length = 3
        * curr = 4 → length = 4
        * curr = 5 → length = 5
        * curr = null → stop

        🔹 Final: length = 5


    🔁 Step 2: Optimize k

        k = k % length; // 2 % 5 = 2

        Avoid unnecessary rotations — same result after full cycles.

        🚀 Step 3: Move fastPointer k steps ahead

        let slowPointer = head;      ---> points to 1
        let fastPointer = head;      ---> points to 1

        for (let i = 0; i < k; i++) {
            fastPointer = fastPointer.next;
        }

        Walkthrough:

            * i = 0 → fastPointer = 2
            * i = 1 → fastPointer = 3

            So now:

            slowPointer → 1  
            fastPointer → 3


    ⏩ Step 4: Move both pointers until fastPointer.next is null

        while (fastPointer.next !== null) {
            slowPointer = slowPointer.next;
            fastPointer = fastPointer.next;
        }

        Walkthrough:

            * fast = 4 → slow = 2
            * fast = 5 → slow = 3
            * fast.next = null → stop

            Now:


            slowPointer → 3  
            fastPointer → 5 (last node)


    🔁 Step 5: Perform Rotation

        fastPointer.next = head;  ---> Connect last node to original head → form a circle

        Now the list is circular: ... → 5 → 1 → 2 → 3 → 4 → 5 → ...

        let newHead = slowPointer.next;  --->  newHead = 4
        slowPointer.next = null;         --->  break the circle

        Final structure: 4 → 5 → 1 → 2 → 3 → null


    ✅ Final Output:  return newHead;

    Output after listToArray: [4, 5, 1, 2, 3]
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
    let length = 0;
    let curr = head;
    while (curr) {
        curr = curr.next;
        length++;
    }

    k = k % length;
    let slowPointer = head;
    let fastPointer = head;

    for (let i = 0; i < k; i++) {
        fastPointer = fastPointer.next;
    }

    while (fastPointer.next !== null) {
        slowPointer = slowPointer.next;
        fastPointer = fastPointer.next;
    }

    fastPointer.next = head;
    let newHead = slowPointer.next;
    slowPointer.next = null;

    return newHead;
};
const list = arrayToList([1, 2, 3, 4, 5]);
const rotated = rotateRight(list, 2);
console.log(listToArray(rotated)); /* Output: [4, 5, 1, 2, 3] */
