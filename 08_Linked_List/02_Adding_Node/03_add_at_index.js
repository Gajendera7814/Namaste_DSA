/*
    How to Think About addAtIndex(index, val)

    > You want to insert a value at a specific position in the list.

    That means:

        > Walk to the node just before that index (i.e., index - 1)
        > Insert your new node between current and next nodes


    addAtIndex(2, 6)

    Initial List:

        head → [1] → [2] → [3] → [4] → null
        index:  0     1     2     3


    Goal: Insert 6 at index 2

    Step-by-step:

        1. Is index 0? ❌ No
        2. Is index == size? ❌ No (size is 4, index is 2)
        3. Traverse to index - 1 = 1 → reach node with val = 2
        4. Insert 6 after 2, and point it to 3

        Final List:


        head → [1] → [2] → [6] → [3] → [4] → null
*/

/*
    🧠 How to Approach addAtIndex(index, value)

    1. Create a new node with the given value.

    2. Handle corner cases:
        - If index === 0, insert at the head.
        - If index === size, insert at the tail.
        - If index < 0 or index > size, return without inserting.

    3. Traverse the list to reach the node at position (index - 1) and store it in curr.

    4. Link the new node:
        - Set newNode.next = curr.next
        - Set curr.next = newNode

    5. Increment the list size to reflect the new node.
*/

class Node {
    constructor(val) {
        this.val = val;      /* Store value */
        this.next = null;    /* Pointer to next node */
    }
};

class LinkedList {
    constructor() {
        this.head = null;   /* Head of list */
        this.size = 0;      /* Track size */
    }

    /* Add new node at beginning */
    addAtHead(val) {
        const newNode = new Node(val);   /* Create new node */
        newNode.next = this.head;        /* Point it to current head */
        this.head = newNode;             /* Move head to new node */
        this.size++;                     /* Increase size */
    }

    /* Add node to the end */
    addToTail(val) {
        const newNode = new Node(val);

        if (this.head == null) {
            this.head = newNode;    /* If list is empty, head = new node */
        } else {
            let current = this.head;

            /* Move to the last node */
            while (current.next !== null) {
                current = current.next;
            }

            /* Point last node's next to new node */
            current.next = newNode;
        }

        this.size++;   /* Increase size */
    }

    /* Add at any index in the list */
    addAtIndex(index, val) {
        const newNode = new Node(val);

        if (index === 0) {
            /* Insert at beginning */
            this.addAtHead(val);
            return;
        }
        else if (index === this.size) {
            /* Insert at end */
            this.addToTail(val);
            return;
        }
        else {
            let curr = this.head;

            /* Traverse to node before desired index */
            for (let i = 0; i < index - 1; i++) {
                curr = curr.next;
            }

            /* Insert new node between curr and curr.next */
            newNode.next = curr.next;
            curr.next = newNode;
        }

        this.size++;   /* Increase size after successful insert */
    }

    /* Print all nodes */
    printList() {
        let curr = this.head;
        let output = "";
        while (curr) {
            output += curr.val + " --> ";
            curr = curr.next;
        }
        output += "null";
        console.log(output);
    }
};

let list = new LinkedList();

/* Manually set up list: 1 → 2 → 3 → 4 */
let node1 = new Node(1);
let node2 = new Node(2);
let node3 = new Node(3);
let node4 = new Node(4);

node1.next = node2;
node2.next = node3;
node3.next = node4;

list.head = node1;
list.size = 4;

list.printList();      /* 1 --> 2 --> 3 --> 4 --> null */
list.addAtIndex(2, 6); /* insert 6 at index 2 */
list.printList();      /* 1 --> 2 --> 6 --> 3 --> 4 --> null */