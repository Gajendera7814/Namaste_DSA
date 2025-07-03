/*
    Initially :-

        [HEAD]
        ↓
        [1] → [2] → [3] → [4] → null


    After addToTail(5) :-

        [HEAD]
        ↓
        [1] → [2] → [3] → [4] → [5] → null
*/

/*
    Key Observations:

    1. Each node has:

        val: Stores the data
        next: Pointer to next node (→ arrow indicates this)

    2. The LinkedList class maintains:

        head: Pointer to first node
        size: Count of nodes

    3. addToTail operation:

        - Creates new node
        - Traverses to last node (where next is null)
        - Links last node to new node
        - Updates size
*/

class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
};

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    /* Add a node to the tail (end) of the list */
    addToTail(val) {
        const newNode = new Node(val);

        if (this.head == null) {
            /* If the list is empty, new node becomes the head */
            this.head = newNode;
        } else {
            let current = this.head;

            /* Traverse to the last node */
            while (current.next !== null) {
                current = current.next;
            }

            /* Set the next of the last node to the new node */
            current.next = newNode;
        }

        this.size++;
    };


    /* Method to print the linked list */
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


/* Step 1: Create a linked list instance */
let list = new LinkedList();


/* Step 2: Manually create nodes 1 -> 2 -> 3 -> 4 */
let node1 = new Node(1);
let node2 = new Node(2);
let node3 = new Node(3);
let node4 = new Node(4);


/* Connect the nodes manually */
node1.next = node2;
node2.next = node3;
node3.next = node4;


/* Step 3: Set node1 as the head of the list */
list.head = node1;
list.size = 4;  /* Manually added 4 nodes */

list.printList();  /* Output: 1 --> 2 --> 3 --> 4 --> null */


/* Step 4: Add a new node (5) at the head */
list.addToTail(5);
list.printList();  /* Output: 1 --> 2 --> 3 --> 4 --> 5 --> null */



/*
    ✅ Initial Setup:

        list = new LinkedList()

        list.head = null
        list.size = 0

    ✅ Manually Created Nodes:

        let node1 = new Node(1);  ---> val: 1, next: null
        let node2 = new Node(2);  ---> val: 2, next: null
        let node3 = new Node(3);  ---> val: 3, next: null
        let node4 = new Node(4);  ---> val: 4, next: null
        

        Manually connect them:

            node1.next = node2;  ----> node1 → node2
            node2.next = node3;  ----> node2 → node3
            node3.next = node4;  ----> node3 → node4
        

        Now the chain looks like: node1 → node2 → node3 → node4 → null
    

    ✅ Assign head and size

        list.head = node1;   ----> head points to node1
        list.size = 4;       ----> manually set size

        So: head → 1 → 2 → 3 → 4 → null
    

    ✅ Call list.printList()

        Loop:

        ► curr = node1 → output = "1 --> "
        ► curr = node2 → output = "1 --> 2 --> "
        ► curr = node3 → output = "1 --> 2 --> 3 --> "
        ► curr = node4 → output = "1 --> 2 --> 3 --> 4 --> "
        ► curr = null → end loop

        Final Output: 1 --> 2 --> 3 --> 4 --> null
    

    ✅ Call list.addToTail(5)

        Step-by-step inside addToTail(5):

        1. newNode = Node(5) → val: 5, next: null
        2. this.head is not null, so go to else block
        3. current = this.head → current = node1

            Traverse Loop:

            ► current = node1 → current.next = node2 ≠ null → move to node2
            ► current = node2 → current.next = node3 ≠ null → move to node3
            ► current = node3 → current.next = node4 ≠ null → move to node4
            ► current = node4 → current.next = null → exit loop

        4. current.next = newNode → node4.next = node5

        5. this.size++ → size = 5


        Updated list: head → 1 → 2 → 3 → 4 → 5 → null
    

    ✅ Call list.printList() again:

        Loop:

        ► curr = node1 → "1 --> "
        ► curr = node2 → "1 --> 2 --> "
        ► curr = node3 → "1 --> 2 --> 3 --> "
        ► curr = node4 → "1 --> 2 --> 3 --> 4 --> "
        ► curr = node5 → "1 --> 2 --> 3 --> 4 --> 5 --> "
        ► curr = null → exit

        Final Output: 1 --> 2 --> 3 --> 4 --> 5 --> null
*/


/*
    Step 1: Create Individual Nodes (Initial State)

        [Node1]        [Node2]        [Node3]        [Node4]
        ├── val: 1     ├── val: 2     ├── val: 3     ├── val: 4
        └── next: null └── next: null └── next: null └── next: null


    Step 2: Connect Nodes Manually

        [Node1]        [Node2]        [Node3]        [Node4]
        ├── val: 1     ├── val: 2     ├── val: 3     ├── val: 4
        └── next: ──────> next: ──────> next: ──────> next: null


    Step 3: Assign to Linked List

        [LinkedList]
        ├── head: ───┐
        └── size: 4  │
                     ↓
                [Node1]
                ├── val: 1
                └── next: ───┐
                             ↓
                            [Node2]
                            ├── val: 2
                            └── next: ───┐
                                         ↓
                                        [Node3]
                                        ├── val: 3
                                        └── next: ───┐
                                                     ↓
                                                    [Node4]
                                                    ├── val: 4
                                                    └── next: null

    Step 4: addToTail(5) Operation
            
        1. Create new Node5:

        [Node5]
        ├── val: 5
        └── next: null
        
    2. Final Structure after adding to tail:

        [LinkedList]
        ├── head: ───┐
        └── size: 5  │
                     ↓
                [Node1]
                ├── val: 1
                └── next: ───┐
                             ↓
                            [Node2]
                            ├── val: 2
                            └── next: ───┐
                                         ↓
                                        [Node3]
                                        ├── val: 3
                                        └── next: ───┐
                                                     ↓
                                                    [Node4]
                                                    ├── val: 4
                                                    └── next: ───┐
                                                                 ↓
                                                            [Node5]
                                                            ├── val: 5
                                                            └── next: null
*/