
/* This is function to create node */
class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

const node1 = new Node(1);
const node2 = new Node(2);
const node3 = new Node(3);
const node4 = new Node(4);

/* This is initialization of linked list */
class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    addAtHead(val) {
        let newNode = new Node(val);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }
}

let list = new LinkedList();
list.addAtHead(5);
console.log(list);


/*
    1. class Node:

        - Yeh ek basic building block hai linked list ka Har Node ke do parts hote hain:

            val: Jis mein data store hota hai
            next: Jo agle node ka reference rakhta hai (shuru mein null hota hai)

    2. class LinkedList:

        - Poori linked list ko manage karne ke liye class constructor mein:

            this.head = null, Shuru mein list khali hoti hai, isliye head null
            this.size = 0, List ka size track karne ke liye

    3. addAtHead(val) method:

        let newNode = new Node(val), ---> Naya node banaya jo given value store karega
        newNode.next = this.head, ---> Naye node ka next current head ko point karega
        this.head = newNode, ---> Ab naya node list ka head ban jayega
        this.size++, ---> List ka size badhaya
*/