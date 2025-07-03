
/*<--------------------------------  how to manually connect nodes in a linked list -------------------------------->*/

/* Step 1: Create Node class */
class Node {
    constructor(val) {
        this.val = val;    /* Stores the actual data/value of the node */
        this.next = null;  /* Pointer/reference to the next node (initially null) */
    }
}

/* Step 2: Create individual nodes */
let node1 = new Node(1);
let node2 = new Node(2);
let node3 = new Node(3);
let node4 = new Node(4);


/* Step 3: Manually connect nodes like 1 -> 2 -> 3 -> 4 */
node1.next = node2;
node2.next = node3;
node3.next = node4;


/* Step 4: Set up head (starting point of linked list) */
let head = node1;


/* Step 5: Print list manually */
let current = head;
let output = "";
while (current !== null) {
    output += current.val + " --> ";
    current = current.next;
}
output += "null";
console.log(output);   /* Output: 1 --> 2 --> 3 --> 4 --> null */