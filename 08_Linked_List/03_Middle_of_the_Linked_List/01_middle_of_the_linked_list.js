/*
    Middle of the Linked List   Leetcode Problem - 876
    <----------------------->   <-------------------->

    Given the head of a singly linked list, return the middle node of the linked list.

    If there are two middle nodes, return the second middle node

    Example - 1
    
        Input: head = [1, 2, 3, 4, 5],  Output: [3, 4, 5]

        Explanation: The middle node of the list is node 3.

    Example - 2

        Input: head = [1, 2, 3, 4, 5, 6],  Output: [4, 5, 6]

        Explanation: Since the list has two middle nodes with values 3 and 4, we return the second one.
*/

/*
    Let’s dry run the function with both test cases:

        [1, 2, 3, 4, 5] → odd length
        [1, 2, 3, 4, 5, 6] → even length


    ✅ Dry Run – Odd-Length: [1, 2, 3, 4, 5]

        We'll assume the linked list: 1 → 2 → 3 → 4 → 5 → null
    
        Initial State:

        slowPointer = head (1)
        fastPointer = head (1)
    
        | Iteration | slowPointer | fastPointer | fastPointer.next | fastPointer.next.next | Action                       |
        |-----------|-------------|-------------|------------------|-----------------------|----------------------------- |
        | 1         | 2           | 3           | ✅ (2)           | ✅ (3)               | Move slow+1, fast+2          |
        | 2         | 3           | 5           | ✅ (4)           | ❌ (null)            | Stop loop (can't go 2 steps) |

        ✅ Final Return: slowPointer = 3

        Output: [3, 4, 5]


    ✅ Dry Run – Even-Length: [1, 2, 3, 4, 5, 6]

        Linked list: 1 → 2 → 3 → 4 → 5 → 6 → null
    
        Initial State:

        slowPointer = head (1)
        fastPointer = head (1)
        

        | Iteration | slowPointer | fastPointer | fastPointer.next | fastPointer.next.next | Action              |
        |-----------|-------------|-------------|------------------|-----------------------|---------------------|
        | 1         | 2           | 3           | ✅ (2)           | ✅ (3)               | Move slow+1, fast+2 |
        | 2         | 3           | 5           | ✅ (4)           | ✅ (5)               | Move slow+1, fast+2 |
        | 3         | 4           | null        | ✅ (6)           | ❌ (null)            | Stop loop           |

        ✅ Final Return: slowPointer = 4

        Output: [4, 5, 6]


    🔁 Summary Table

        | Input                | Final slowPointer | Output      |
        |----------------------|-------------------|-------------|
        | [1, 2, 3, 4, 5]      | 3 (middle)        |  [3, 4, 5]  |
        | [1, 2, 3, 4, 5, 6]   | 4 (second middle) |  [4, 5, 6]  |
*/


/*
    📊 Dry Run: Input = [1, 2, 3, 4, 5]

        | Step | slowPointer.val | fastPointer.val |   Operation                       |
        |------|-----------------|-----------------|-----------------------------------|
        | 0    | 1               | 1               | Initial pointers                  |
        | 1    | 2               | 3               | slow + 1, fast + 2                |
        | 2    | 3               | 5               | slow + 1, fast + 2                |
        | 3    | -               | null            | loop ends (fastPointer is null)   |

        ✅ Result: slowPointer is at node 3 → Middle of [1, 2, 3, 4, 5]


    📊 Dry Run: Input = [1, 2, 3, 4, 5, 6]

        | Step | slowPointer.val | fastPointer.val | Operation        |
        |------|-----------------|-----------------|------------------|
        | 0    | 1               | 1               | Initial pointers |
        | 1    | 2               | 3               | slow +1, fast +2 |
        | 2    | 3               | 5               | slow +1, fast +2 |
        | 3    | 4               | null            | loop ends        |

        ✅ Result: slowPointer is at node 4 → Middle of [1, 2, 3, 4, 5, 6] (for even length, returns 2nd middle)


    📌 Explanation

        - slowPointer moves 1 node at a time.
        - fastPointer moves 2 nodes at a time.
        - When fastPointer reaches the end:
            - slowPointer is at the middle.
*/

/* ✅ Definition for singly-linked list node */
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}


/* ✅ Helper: Convert array to linked list Because LeetCode gives us a linked list, but in VS Code we only have arrays.
    So we need to build the linked list manually for local testing. */

const arrayToList = (arr) => {
    if (arr.length === 0) return null;
    let head = new ListNode(arr[0]);
    let current = head;

    for (let i = 1; i < arr.length; i++) {
        current.next = new ListNode(arr[i]);
        current = current.next;
    }
    return head;
};


/* ✅ Helper: Convert linked list to array This is for display purposes in console, so we can see the output clearly.*/
const listToArray = (head) => {
    const result = [];

    while (head !== null) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};


/* ✅ Main function: Find the middle node of the linked list */
const middleNode = (head) => {
    let slowPointer = head;  /* Moves one step at a time */
    let fastPointer = head;  /* Moves two steps at a time */

    /* When fastPointer reaches the end, slowPointer will be at the middle */
    while (fastPointer !== null && fastPointer.next !== null) {
        slowPointer = slowPointer.next;
        fastPointer = fastPointer.next.next;
    }

    /* Return the middle node (not just value, full node onwards) */
    return slowPointer;
};

let head1 = arrayToList([1, 2, 3, 4, 5]);      /* Odd-length list */
let head2 = arrayToList([1, 2, 3, 4, 5, 6]);   /* Even-length list */

let mid1 = middleNode(head1);
let mid2 = middleNode(head2);

console.log(listToArray(mid1)); /* Output: [3, 4, 5] */
console.log(listToArray(mid2)); /* Output: [4, 5, 6] */


/*
    ⏰ Time Complexity: O(n)

        - fastPointer moves 2 steps at a time, so it reaches the end in \~n/2 steps.
        - slowPointer moves 1 step at a time.
        - But both pointers traverse the list only once.
        - So the loop runs O(n) time, where n is the number of nodes in the linked list.

    🧠 Space Complexity: O(1)

        - Only two pointers (slowPointer and fastPointer) are used.
        - No extra space or data structures are used regardless of list size.
*/