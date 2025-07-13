/*
    Swap Nodes in Pairs     Leetcode Problem - 24
    <----------------->     <-------------------->

    Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying 
    the values in the list's nodes (i.e., only nodes themselves may be changed.)


    Example 1:

        Input: head = [1, 2, 3, 4],  Output: [2, 1, 4, 3]

    Example 2:

        Input: head = [],  Output: []

    Example 3:

        Input: head = [1],  Output: [1]

    Example 4:

        Input: head = [1, 2, 3],  Output: [2, 1, 3]
*/

/*
    Input: [1, 2, 3, 4, 5, 6]
    
    ✅ First, convert the array to a linked list:

        head → 1 → 2 → 3 → 4 → 5 → 6 → null
    
    🔁 Step-by-Step Dry Run


    🔹 Initialize dummy node and pointers:

        let dummyNode = new ListNode();  --->  dummyNode.val = 0, dummyNode.next = null
        dummyNode.next = head;  --->  dummyNode.next points to 1

        Now the list is:

        dummy → 0 → 1 → 2 → 3 → 4 → 5 → 6
                    ↑   ↑
                   curr nextElem
        

        Initial pointers:

            prev = dummyNode
            curr = head = 1
            nextElem = head.next = 2


    🌀 First Iteration

        Swap 1 and 2

        1. prev.next = nextElem
            
            → 0 → 2

        2. curr.next = nextElem.next
            
            → 1 → 3

        3. nextElem.next = curr
            
            → 2 → 1

        4. Move pointers:

            prev = curr = 1
            curr = curr.next = 3
            nextElem = curr.next = 4

        ✅ List after first swap:

        
        dummy → 0 → 2 → 1 → 3 → 4 → 5 → 6
                            ↑   ↑
                          curr nextElem
        

    🌀 Second Iteration

        Swap 3 and 4

        1. prev.next = nextElem
            
            → 1 → 4

        2. curr.next = nextElem.next
            
            → 3 → 5

        3. nextElem.next = curr
            
            → 4 → 3

        4. Move pointers:

            prev = curr = 3
            curr = curr.next = 5
            nextElem = curr.next = 6

        ✅ List after second swap:

    
        dummy → 0 → 2 → 1 → 4 → 3 → 5 → 6
                                    ↑   ↑
                                  curr nextElem
        

    🌀 Third Iteration

        Swap 5 and 6

        1. prev.next = nextElem
            
            → 3 → 6

        2. curr.next = nextElem.next
            
            → 5 → null

        3. nextElem.next = curr
            
            → 6 → 5

        4. Move pointers:

            prev = curr = 5
            curr = curr.next = null
            nextElem = null → end of list

        ✅ Final list after third swap:

    
        dummy → 0 → 2 → 1 → 4 → 3 → 6 → 5 → null
    

    🟩 Return: return dummyNode.next;  → node with value 2
    
    So the result is: [2, 1, 4, 3, 6, 5]
    
    ✅ Final Output:  [2, 1, 4, 3, 6, 5]
*/


/* ✅ Step 1: Define ListNode class */
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
};

/* ✅ Step 2: Convert array → linked list */
const arrayToList = (arr) => {
    const dummy = new ListNode();
    let current = dummy;
    for (const num of arr) {
        current.next = new ListNode(num);
        current = current.next;
    }
    return dummy.next;
};

/* ✅ Step 3: Convert linked list → array (for printing result) */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};

/* ✅ Step 4: Swap Nodes in Pairs */
const swapPairs = (head) => {
    /* 🧪 Base case: if list is empty or has only 1 node, return as-is */
    if (!head || !head.next) return head;

    /* 📦 Dummy node to simplify head swapping (avoid special case) */
    let dummyNode = new ListNode();
    dummyNode.next = head;

    /* Pointers for swapping */
    let prev = dummyNode;
    let curr = head;
    let nextElem = head.next;

    /* 🔁 Traverse list in pairs */
    while (curr && nextElem) {
        /* 💡 Swap logic */
        prev.next = nextElem;         /* connect prev to second node */
        curr.next = nextElem.next;    /* first node points to node after pair */
        nextElem.next = curr;         /* second node points to first node */

        /* 🔄 Move pointers ahead for next swap */
        prev = curr;
        curr = curr.next;
        nextElem = (curr !== null) && curr.next;
    }

    /* ✅ Return the new head (dummy.next) */
    return dummyNode.next;
};

const list = arrayToList([1, 2, 3, 4, 5, 6]);
const swapped = swapPairs(list);
console.log(listToArray(swapped));  /* Output: [2, 1, 4, 3, 6, 5] */


/*
    ⏱️ Time Complexity: O(n), Where n is the number of nodes in the linked list.

        Why?

        - The function traverses the list once, pairing nodes as it goes.
        - Each node is visited only once.
        - Even though we perform a few operations per iteration (pointer reassignment), all are constant time.

        > ✅ Total Time = O(n)


    🧠 Space Complexity: O(1)

        Why?

        - We only use a fixed number of pointers: prev, curr, nextElem, and dummyNode.
        - No recursion, and we don’t use any extra data structures (arrays, stacks, maps, etc.)
*/