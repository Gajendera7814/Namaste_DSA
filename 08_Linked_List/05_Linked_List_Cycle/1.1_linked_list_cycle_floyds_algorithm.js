/*
    Linked List Cycle - Floyd's Algorithm (Floyd's cycle finding algorithm)
    <--------------------------------------------------------------------->

    Given head, the head of a linked list, determine if the linked list has a cycle in it.

    There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following 
    the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. 
    Note that pos is not passed as a parameter.

    Return true if there is a cycle in the linked list. Otherwise, return false.

    Example - 1

        Input: head = [3, 2, 0, -4],  pos = 1,  Output: true

        Explanation: There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).

    Example - 2

        Input: head = [1, 2],  pos = 0,  Output: true

        Explanation: There is a cycle in the linked list, where the tail connects to the 0th node.

    Example - 3

        Input: head = [1],  pos = -1,  Output: false

        Explanation: There is no cycle in the linked list.
*/

/*
    const head = createLinkedListWithCycle([3, 2, 0, -4], 1);

    This creates the list:

        3 → 2 → 0 → -4
            ↑        ↓
            ←←←←←←←←←

    🧮 Dry Run Table

        | Iteration |  slowPointer.val  | nfastPointer.val  |  After Move: slowPointer →  |  After Move: fastPointer →  |
        |-----------|-------------------|-------------------|-----------------------------|-----------------------------|
        | Start     | 3                 | 2                 | 2                           | 0                           |
        | 1         | 2                 | 0                 | 0                           | 2                           |
        | 2         | 0                 | 2                 | -4                          | 0                           |
        | 3         | -4                | 0                 | 2                           | -4                          |
        | 4         | 2                 | -4                | 0                           | 2                           |
        | 5         | 0                 | 2                 | -4                          | 0                           |
        | 6         | -4                | 0                 | 2                           | -4                          |
        | 7         | 2                 | -4                | 0                           | 2                           |
        | 8         | 0                 | 2                 | -4                          | 0                           |
        | 9         | -4                | 0                 | 2                           | -4                          |
        | 10        | 2                 | -4                | 0                           | 2                           |
        | 11        | 0                 | 2                 | -4                          | 0                           |
        | 12        | -4                | 0                 | 2                           | -4                          |
        | 13        | 2                 | -4                | 0                           | 2                           |
        | 14        | 0                 | 2                 | -4                          | 0                           |
        | 15        | -4                | 0                 | 2                           | -4                          |
        | 16        | 2                 | -4                | 0                           | 2                           |
        | 17        | 0                 | 2                 | -4                          | 0                           |
        | 18        | -4                | 0                 | 2                           | -4                          |
        | 19        | 2                 | -4                | 0                           | 2                           |
        | 20        | 0                 | 2                 | -4                          | 0 ← meeting point ✅        |

    ✅ Conclusion:
        
        - At iteration 20, both pointers meet at node 0.
        - Since slowPointer === fastPointer, a cycle is detected and true is returned.
*/

/* Using Slow & fast Pointer Approach */

/*
    if (head === null) ----> if (!head)

    if (fastPointer == null || fastPointer.next == null) ---> if (!fastPointer || !fastPointer.next)
*/


/* Node class definition */
class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
};


/* Helper function to create a linked list with a cycle */
function createLinkedListWithCycle(arr, pos) {
    if (arr.length === 0) return null;

    const nodes = arr.map(val => new ListNode(val));
    for (let i = 0; i < nodes.length - 1; i++) {
        nodes[i].next = nodes[i + 1];
    }

    if (pos !== -1) {
        nodes[nodes.length - 1].next = nodes[pos]; /* Create cycle */
    }

    return nodes[0]; /* Return head */
};


const hasCycle = (head) => {
    if (!head) return false; /* Corner Case: Empty list (head is null or undefined) */

    let slowPointer = head;
    let fastPointer = head.next;

    while (slowPointer != fastPointer) {
        /* Corner Case: Reached end of list (no cycle), IMPORTANT: Check fastPointer FIRST before accessing fastPointer.next */
        if (!fastPointer || !fastPointer.next) {
            return false;
        }

        /* Move pointers ahead */
        slowPointer = slowPointer.next;
        fastPointer = fastPointer.next.next;
    }

    /* If loop exits due to pointers meeting → cycle detected */
    return true;
};

const head = createLinkedListWithCycle([3, 2, 0, -4], 1); /* pos = 1 means cycle at node 2 */
console.log(hasCycle(head)); /* Output: true */


/*
    ⏱ Time Complexity: O(n)

    ✅ Why?

        - n is the number of nodes in the linked list.
        - There are k non-cyclic nodes (before cycle starts), and
        - The cycle has c nodes.

        🔹 Two phases:

        1. Detection Phase (before pointers meet):

            - slowPointer moves one step, fastPointer moves two steps.
            - In worst case, fastPointer catches up with slowPointer in at most O(n) steps.

        2. Meeting in Cycle:

            - Once both are inside the cycle, they will meet in at most c iterations.
            - Because fastPointer closes the gap by 1 node per iteration.

        ✅ So total iterations: O(k + c) ≤ O(n)


    📦 Space Complexity: O(1)

    ✅ Why?

        - No extra space or data structures are used.
        - Just two pointers (slowPointer, fastPointer), regardless of input size.
*/