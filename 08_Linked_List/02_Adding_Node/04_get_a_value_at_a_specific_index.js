/*
    Initially: head → 10 → 20 → 30 → 40 → null

    getAtIndex(2), Output: 30


    🔍 How to Retrieve a Value at a Specific Index in a Linked List

    1. Validate the index

        - If index < 0 or index >= size, return null or an error (index is out of bounds).

    2. Start from the head

        - Initialize a pointer (curr) at the head of the list.

    3. Traverse the list

        - Move curr forward index times using a loop.

    4. Return the value

        - Once at the target node, return curr.val.
*/


class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    /* Get value at a specific index */
    getAtIndex(index) {
        /* Step 1: Check if index is out of bounds */
        if (index < 0 || index >= this.size) {
            return -1;
        }

        /* Step 2: Start from head */
        let curr = this.head;

        /* Step 3: Traverse to the index */
        for (let i = 0; i < index; i++) {
            curr = curr.next;
        }

        /* Step 4: Return the value */
        return curr.val;
    }
}


/* Create linked list instance */
let list = new LinkedList();

/* Manually create nodes with correct values: 10 → 20 → 30 → 40 */
let node1 = new Node(10);
let node2 = new Node(20);
let node3 = new Node(30);
let node4 = new Node(40);

/* Connect nodes */
node1.next = node2;
node2.next = node3;
node3.next = node4;

/* Assign head and size */
list.head = node1;
list.size = 4;

console.log(list.getAtIndex(0)); // Output: 10
console.log(list.getAtIndex(2)); // Output: 30
console.log(list.getAtIndex(4)); // Output: -1