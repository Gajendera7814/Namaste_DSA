/*
    Remove Nth Node From End of List    Leetcode Problem - 19
    <------------------------------>    <-------------------->

    Given the head of a linked list, remove the nth node from the end of the list and return its head.

    Example 1:

        Input: head = [1, 2, 3, 4, 5], n = 2
        Output: [1, 2, 3, 5]

    Example 2:

        Input: head = [1], n = 1
        Output: []

    Example 3:

        Input: head = [1, 2], n = 1
        Output: [1]
*/

/*
    🔁 Approach 2: One-Pass Solution Using Two Pointers
    <-------------------------------------------------->

    1. Add a sentinel (dummy) node before the head of the list.

    2. Advance the first pointer n steps ahead from the sentinel.

    3. Then move both pointers (first and second) one step at a time until the first pointer reaches the end of the list.

    4. At this point, the second pointer will be right before the node to be removed. 
       Simply set second.next = second.next.next to delete it.
*/

/*
    Input: [1, 2, 3, 4, 5], n = 2

    🔧 Code Summary: You’re trying to remove the 2nd node from the end of the list.

        Final list should be: [1] → [2] → [3] → [5]

    ✅ Dry Run Step-by-Step:

        📌 Step 0: Input Conversion

            head = arrayToList([1, 2, 3, 4, 5]);
    
            Converted Linked List: head → [1] → [2] → [3] → [4] → [5] → null
    

        🧩 Step 1: Create a sentinel (dummy) node

            let sentinelNode = new ListNode(0);
            sentinelNode.next = head;
            

            New list with dummy:

    
            sentinel → [0] → [1] → [2] → [3] → [4] → [5] → null
                        ↑
                       head
            

        🧩 Step 2: Move firstPointer ahead by n steps

            let firstPointer = sentinelNode;
            for (let i = 0; i < n; i++) {
                firstPointer = firstPointer.next;
            }
            

            i = 0 → firstPointer at [0] → moves to [1]
            i = 1 → firstPointer at [1] → moves to [2]

            ✅ After loop: firstPointer → [2]
            

        🧩 Step 3: Move both firstPointer and secondPointer until firstPointer.next is null


            let secondPointer = sentinelNode;

            while (firstPointer.next) {
                secondPointer = secondPointer.next;
                firstPointer = firstPointer.next;
            }
            

            | Iteration | firstPointer | secondPointer |
            |-----------|--------------|---------------|
            | 1         |  [3]         |  [1]          |
            | 2         |  [4]         |  [2]          |
            | 3         |  [5]         |  [3]          |
            | 4         |  null        | -- loop exits |

            ✅ After loop:

                firstPointer is now at [5]
                secondPointer is at [3]


        🧩 Step 4: Delete target node

            secondPointer.next = secondPointer.next.next;

            → secondPointer.next = [4]
            → secondPointer.next.next = [5]
            → Skip node [4]

            ✅ List becomes: sentinel → [0] → [1] → [2] → [3] → [5] → null
    

        🧩 Step 5: Return new head

            return sentinelNode.next;
    

        Returns: head → [1] → [2] → [3] → [5] → null

    🟩 Final Output: [1, 2, 3, 5]
*/


/* Define ListNode class */
class ListNode {
    constructor(val, next) {
        this.val = val;
        this.next = next;
    }
};

/* Convert array to linked list */
const arrayToList = (arr) => {
    const dummy = new ListNode();
    let current = dummy;
    for (const num of arr) {
        current.next = new ListNode(num);
        current = current.next;
    }
    return dummy.next;
};

/* Convert linked list to array */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};

/* Two-pointer approach to remove N-th node from end */
const removeNthFromEnd = (head, n) => {
    /* Step 1 - Add a sentinel node before the head of the list. */
    let sentinalNode = new ListNode(0);
    sentinalNode.next = head;

    /* Step 2 - Move first pointer n steps ahead from the sentinel. */
    let firstPointer = sentinalNode;
    for (let i = 0; i < n; i++) {
        firstPointer = firstPointer.next;
    }

    /* move both pointers (first and second) one step at a time until the first pointer reaches the end of the list. */
    let secondPointer = sentinalNode;
    while (firstPointer.next) {
        secondPointer = secondPointer.next;
        firstPointer = firstPointer.next;
    }

    /* At this point, the second pointer will be right before the node to be removed. */
    secondPointer.next = secondPointer.next.next;

    return sentinalNode.next;
};
const head = arrayToList([1, 2, 3, 4, 5]);
const result = removeNthFromEnd(head, 2);
console.log(listToArray(result)); /* Output: [1, 2, 3, 5] */

console.log(listToArray(removeNthFromEnd(arrayToList([1]), 1)));    // Output: []
console.log(listToArray(removeNthFromEnd(arrayToList([1, 2]), 1))); // Output: [1]


/*
    ⏱️ Time Complexity: O(n), where n is the number of nodes in the linked list

        First loop moves firstPointer ahead by n + 1 → O(n)
        Second loop runs until firstPointer reaches the end → O(n − (n + 1)) = O(n)
        Deletion is done in constant time → O(1)


    🧠 Space Complexity: O(1)

        - Only a few pointers (sentinel, firstPointer, secondPointer) are used
        - No recursion, no extra data structures
*/