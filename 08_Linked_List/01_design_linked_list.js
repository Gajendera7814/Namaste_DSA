class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

class MyLinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }
}

const node1 = new Node(10);
const node2 = new Node(20);
const node3 = new Node(30);

console.log(node1, node2, node3);
/* Output: Node { val: 10, next: null } Node { val: 20, next: null } Node { val: 30, next: null } */


node1.next = node2;
node2.next = node3;

console.log(node1, node2, node3);
/*  Output:

    Node {
        val: 10,
        next: Node { val: 20, next: Node { val: 30, next: null } }
    } Node { val: 20, next: Node { val: 30, next: null } } Node { val: 30, next: null }
*/



const list = new MyLinkedList();
list.head = node1;
let current = list.head;
console.log(current);
/*
    Node {
        val: 10,
        next: Node { val: 20, next: Node { val: 30, next: null } }
    }
*/

console.log(current.val); /* Output: 10, because node1 assign to list head. */

list.size = 3;

while (current) {
    console.log(current.val); /* Output: 10 20 30 */
    current = current.next;
}

