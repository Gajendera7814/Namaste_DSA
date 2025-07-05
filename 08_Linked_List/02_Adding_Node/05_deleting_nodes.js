/*
    Deleting nodes in a linked list

    ✅ Initial List: [10] → [20] → [30] → [40] → null
    
    🔸 1. Delete Head Node

        list.deleteHead();
        list.printList();    ---> Output: 20 → 30 → 40 → null

        Explanation: Head (10) is removed → head = head.next


    🔸 2. Delete Tail Node

        list.deleteTail();
        list.printList();    ---> Output: 20 → 30 → null

        Explanation: Traverse to second-last node (30), set next = null


    🔸 3. Delete at Index 0 (same as head)

        list.deleteAtIndex(0);
        list.printList();    ---> Output: 30 → null

        Explanation: index === 0 → handled by deleteHead()


    🔸 4. Delete at Index 1 (middle node)

        list.addToTail(40);
        list.addToTail(50);
        list.printList();    ---> Output: 30 → 40 → 50 → null

        list.deleteAtIndex(1);
        list.printList();    ---> Output: 30 → 50 → null

        Explanation: Traverse to node at index - 1 = 0 (value 30), Set 30.next = 50 (skipping 40)


    🔸 5. Delete at Invalid Index
        
        list.deleteAtIndex(10);  ---> Invalid index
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

    /* 🟥 Delete the head node */
    deleteHead() {
        if (!this.head) return;
        this.head = this.head.next;
        this.size--;
    }

    /* 🟥 Delete the last node (tail) */
    deleteTail() {
        if (!this.head) return;
        if (!this.head.next) {
            this.head = null;
        } else {
            let curr = this.head;
            while (curr.next.next) {
                curr = curr.next;
            }
            curr.next = null;
        }
        this.size--;
    }

    /* 🟥 Delete node at specific index */
    deleteAtIndex(index) {
        /* Corner Cases */
        if (index < 0 || index >= this.size) {
            console.log("Invalid index");
        }

        /* Corner Cases */
        if (index === 0) {
            this.deleteHead();
            return;
        }

        let curr = this.head;
        for (let i = 0; i < index - 1; i++) {
            curr = curr.next;
        }

        curr.next = curr.next.next;
        this.size--;
    }

    /* 🔎 Print the list */
    printList() {
        let curr = this.head;
        let output = "";
        while (curr) {
            output += curr.val + " → ";
            curr = curr.next;
        }
        console.log(output + "null");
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

list.deleteHead();        /* Removes 10 */
list.printList();         /* 20 → 30 → 40 → null */

list.deleteTail();        /* Removes 40 */
list.printList();         /* 20 → 30 → null */

list.deleteAtIndex(1);    /* Removes 30 */
list.printList();         /* 20 → null */