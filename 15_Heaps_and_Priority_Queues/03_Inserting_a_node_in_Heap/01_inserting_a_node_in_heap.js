
/*
    🧮 Initial Heap Array: [5, 10, 20, 30]

    🌳 Tree Representation:

        5
       / \
     10   20
    /
   30

*/


/* Class representing a Min Heap data structure */
class MinHeap {
    constructor() {
        /* 
            Initialize heap array (index 0 = root) 
            Example heap starts with [5, 10, 20, 30]
        */
        this.heap = [5, 10, 20, 30];
    };

    /* Get index of left child of node at index i */
    getLeftChildIndex(i) {
        return (2 * i) + 1;
    };

    /* Get index of right child of node at index i */
    getRightChildIndex(i) {
        return (2 * i) + 2;
    };

    /* Get index of parent of node at index i */
    getParentIndex(i) {
        return Math.floor((i - 1) / 2);
    };

    /* Insert a new value into the heap */
    insert(val) {
        /* Step 1: Push value to the end of heap */
        this.heap.push(val);

        /* Step 2: Get last index of inserted element */
        let lastIndex = this.heap.length - 1;

        /* Step 3: Reorder the heap to maintain Min-Heap property */
        this.heapifyUp(lastIndex);
    };

    /* Move the inserted element up until heap property is satisfied */
    heapifyUp(i) {
        while (i > 0) {
            /* Get parent index */
            let parentIndex = this.getParentIndex(i);

            /* If child < parent, swap them */
            if (this.heap[i] < this.heap[parentIndex]) {
                [this.heap[i], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[i]];
                /* Move up to parent index */
                i = parentIndex;
            } else {
                /* Stop if heap property is maintained */
                break;
            }
        }
    };
};

/* Create a MinHeap instance */
let heap = new MinHeap();

/* Insert new values */
heap.insert(1);
heap.insert(0);

console.log(heap.heap);

/*
    🔹 Dry Run: Initial heap = [5, 10, 20, 30]
        
        🔸 Insert(1) → [1, 5, 20, 30, 10]
        🔸 Insert(0) → [0, 1, 20, 30, 10, 5]
        
        🔸 Result = [0, 1, 20, 30, 10, 5]

    ✅ Min-Heap property maintained: Each parent node is smaller than its children.
*/

/*
    🌳 Min Heap Tree Representation: [0, 1, 20, 30, 10, 5]

          0
        /   \
       1     20
      / \    /
    30  10  5

*/



/*
    🧩 Initial State: 
    
        🔸 Heap: [5, 10, 20, 30]

    🌳 Tree:

        5
       / \
     10   20
    /
   30

    ✅ This is already a valid Min Heap — every parent is smaller than its children.


    🔁 Step 1: Insert(1)

    1️⃣ Push 1 to the end: [5, 10, 20, 30, 1]

    🌳 Tree before heapify:

        5
       / \
     10   20
    / \
   30  1

    👉 Now we call heapifyUp() for index 4 (value 1).


    2️⃣ Heapify Up Process

        | Step | Current Index (i) | Parent Index | Compare     | Action     |
        |------|-------------------|--------------|-------------|------------|
        | 1    |   4 (1)           |   1 (10)     |  1 < 10     | swap(1,10) |
        | 2    |   1 (1)           |   0 (5)      |  1 < 5      | swap(1,5)  |
        | 3    |   0 (1)           |     —        | Stop (root) | ✅        |


    ✅ After heapifyUp: [1, 5, 20, 30, 10]

    🌳 Tree:

        1
       / \
      5   20
     / \
   30  10


    ✅ Still a valid Min Heap.

    
    🔁 Step 2: Insert(0)

    1️⃣ Push 0 to the end: [1, 5, 20, 30, 10, 0]

    🌳 Tree before heapify:

        1
       / \
      5   20
     / \   \
   30  10   0

    👉 Now call heapifyUp() for index 5 (value 0).

    2️⃣ Heapify Up Process

        | Step | Current Index (i) | Parent Index | Compare     | Action     |
        |------|-------------------|--------------|-------------|------------|
        | 1    |   5 (0)           |   2 (20)     |   0 < 20    | swap(0,20) |
        | 2    |   2 (0)           |   0 (1)      |   0 < 1     | swap(0,1)  |
        | 3    |   0 (0)           |    —         | Stop (root) | ✅         |


    ✅ Final Heap: [0, 5, 1, 30, 10, 20]

    👉 Final Tree:

          0
        /   \
       5     1
      / \   /
    30  10 20

*/