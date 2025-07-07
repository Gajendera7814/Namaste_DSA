/*
    Linked List Cycle    Leetcode Problem - 141
    <--------------->    <-------------------->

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
    🔗 Linked List Structure (with a cycle):

        node1 → node2 → node3 → node4
                ↑              ↓
                ← ← ← ← ← ← ← ←


        node1: value = 3
        node2: value = 2
        node3: value = 0
        node4: value = -4
        node4.next = node2 → this introduces a cycle


    🧪 Step-by-step Execution

        Initial State:

            curr = node1 (val = 3)
            seenNode = {}

    🔁 1st Iteration:

        curr = node1
        seenNode.has(curr) → false
        Add node1 to seenNode
        Move curr = node2

        State: seenNode = { node1 }

    🔁 2nd Iteration:

        curr = node2
        seenNode.has(curr) → false
        Add node2 to seenNode
        Move curr = node3

        State: seenNode = { node1, node2 }

    🔁 3rd Iteration:

        curr = node3
        seenNode.has(curr) → false
        Add node3 to seenNode
        Move curr = node4

        State: seenNode = { node1, node2, node3 }

    🔁 4th Iteration:

        curr = node4
        seenNode.has(curr) → false
        Add node4 to seenNode
        Move curr = node2 (cycle begins here)

        State: seenNode = { node1, node2, node3, node4 }

    🔁 5th Iteration:

        curr = node2
        seenNode.has(curr) → true ✅ cycle detected
        return true

        ✅ Final Output: true
*/


/* ListNode class definition */
class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
};

/* Create a linked list with a cycle */
let node1 = new ListNode(3);
let node2 = new ListNode(2);
let node3 = new ListNode(0);
let node4 = new ListNode(-4);

node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node2; /* This creates the cycle */

const hasCycle = (head) => {
    let seenNode = new Set();
    let curr = head;

    while (curr != null) {
        if (seenNode.has(curr)) {
            return true;
        }

        seenNode.add(curr);
        curr = curr.next;
    }

    return false;
};
console.log(hasCycle(node1));

/*
    ⏰ Time Complexity

        Let n be the number of nodes in the linked list:

            - In the worst case (no cycle), you traverse all n nodes exactly once → O(n) time.
            - In the case with a cycle, you’ll detect the cycle when re-visiting a node → Still O(n), because you may 
              visit up to n nodes before detecting a cycle.

        ✅ Time Complexity: O(n)


    💾 Space Complexity

        - You're using a Set to store references to visited nodes.
        - In the worst case (no cycle), you'll store all n nodes.

        ✅ Space Complexity: O(n)
*/