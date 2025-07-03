/* Node class definition - blueprint for creating each node in linked list */
class Node {
    constructor(val) {
        this.val = val;    /* Stores the actual data/value of the node */
        this.next = null;  /* Pointer/reference to the next node (initially null) */
    }
}


/* Linked List class definition - manages the overall list structure */
class MyLinkedList {
    constructor() {
        this.head = null;  /* Points to first node (null when list is empty) */
        this.size = 0;     /* Tracks total number of nodes in the list */
    }
}


/* Creating individual nodes with values 10, 20, 30 */
const node1 = new Node(10);
const node2 = new Node(20);
const node3 = new Node(30);


console.log(node1, node2, node3);
/* Output shows each node is currently independent with next = null */


/* Linking the nodes together to form a chain */
node1.next = node2; /* Makes node1 point to node2 (10 → 20) */
node2.next = node3; /* Makes node2 point to node3 (20 → 30) */


console.log(node1, node2, node3);
/* Output shows the nested structure: 10 → 20 → 30 → null */



/* Creating a new linked list instance */
const list = new MyLinkedList();
list.head = node1;        /* Makes node1 the first node in our list */
let current = list.head;  /* Creating a pointer to traverse the list (starts at head) */
console.log(current.val); /* Output: 10, kyuki humne list.head = node1 kiya tha aur node1 ki value 10 hai */
list.size = 3;            /* List ka size manually 3 set kiya (kyuki hume pata hai 3 nodes hain: 10, 20, 30) */

/* Pure linked list ko traverse karne ka loop */
while (current) {
    console.log(current.val); 
    /* Har iteration mein current node ki value print hogi: 10 (node1), 20 (node2), 30 (node3) */
    
    current = current.next; 
    /* 
        Current ko agle node pe move karna:
        Pehle: current = node1.next (node2)
        Dusra: current = node2.next (node3)
        Teesra: current = node3.next (null) 
    */

    /* Loop tab tak chalta hai jab tak current null nahi ho jata Jab current null ho jayega to loop ruk jayega */
}


/*
    Key Explanations:

    1. Node Class:

        - val: Stores the node's data (number, string, object etc.)
        - next: Reference to next node (like a chain link)

    2. MyLinkedList Class:

        - head: Entry point to access the list
        - size: Useful for quick length checks

    3. Node Creation:

        - Each new Node() creates an independent node
        - Initially all nodes are disconnected (next=null)

    4. Linking Nodes:

        - node1.next = node2 creates the first link
        - node2.next = node3 extends the chain

    5. List Initialization:

        - list.head = node1 makes our chain official
        - current pointer helps in traversal operations

    This shows the complete lifecycle:
    
    1. Node creation → 2. Node linking → 3. List formation → 4. Traversal setup

*/