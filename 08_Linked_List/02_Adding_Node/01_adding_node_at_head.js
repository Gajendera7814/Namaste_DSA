/*
    Initially :-

        HEAD → [1] → [2] → [3] → [4] → null

    After addAtHead(5) :-

        HEAD → [5] → [1] → [2] → [3] → [4] → null
*/

/* Node class for creating new nodes */
class Node {
    constructor(val) {
        this.val = val;    /* Set the value of the node */
        this.next = null;  /* Initially, the next pointer is null */
    }
}

/* LinkedList class */
class LinkedList {
    constructor() {
        this.head = null;   /* Initially, the list is empty, so head is null */
        this.size = 0;      /* Start the size from 0 */
    }

    /* Method to add a new node at the beginning (head) of the list */
    addAtHead(val) {
        const newNode = new Node(val);  /* Create a new node with the given value --> newNode = new Node(5) */
        newNode.next = this.head;       /* Point the new node to the current head --> newNode.next = head (means 5 points to 1) */
        this.head = newNode;            /* Update the head to the new node --> head = newNode (head now points to 5) */
        this.size++;                    /* Increase the size of the list by 1 */
    }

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
}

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
list.addAtHead(5);
list.printList();  /* Output: 5 --> 1 --> 2 --> 3 --> 4 --> null */


/*
    Step 1: Create Empty Linked List
    
        [LinkedList]
            │
            ├── head: null
            └── size: 0
        

    Step 2: Create Individual Nodes
    
        [Node1]      [Node2]      [Node3]      [Node4]
           │            │            │            │
        val: 1        val: 2        val: 3        val: 4
        next: null    next: null    next: null    next: null
        

    Step 3: Connect Nodes Manually
    
        [Node1] → [Node2] → [Node3] → [Node4] → null
        │          │          │          │
        val: 1     val: 2     val: 3     val: 4
        

    Step 4: Set as Linked List
        
        [LinkedList]
            │
            ├── head: ───┐
            │            ↓
            └── size: 4  [Node1] → [Node2] → [Node3] → [Node4] → null
            

    Step 5: Add New Node (5) at Head

        1. Create new Node5:
        
            [Node5]
                │
                val: 5
                next: null
    

        2. Before connection:
    
            [Node5]   [LinkedList]
            │          │
            next: null ├── head: ───┐
                       │            ↓
                       └── size: 4  [Node1] → [Node2] → [Node3] → [Node4] → null
            

        3. After connection:
            
            [LinkedList]
            │
            ├── head: ───┐
            │            ↓
            └── size: 5  [Node5] → [Node1] → [Node2] → [Node3] → [Node4] → null
            

        Final Linked List Structure: 5 → 1 → 2 → 3 → 4 → null
    

    Visual Representation:
    
        [HEAD]
        ↓
        [5] → [1] → [2] → [3] → [4] → null
        

    Key Points:

        1. Each arrow represents the next pointer
        2. The last node always points to null
        3. Adding at head involves:
            - Creating new node
            - Pointing its next to current head
            - Updating head to new node
        4. Original connections remain intact
*/