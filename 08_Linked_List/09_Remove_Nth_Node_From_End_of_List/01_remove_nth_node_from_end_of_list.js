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
    💡 Why Use a Sentinel (Dummy) Node in Linked Lists?

        In linked list problems — especially deletion — managing edge cases like removing the head node can be tricky.
        This is where a sentinel node (also called a dummy node) comes in.

        A sentinel node is a temporary starter node placed before the actual head of the list.

        🔧 Benefits of Using a Sentinel Node:

            1. Acts as a consistent previous node before the head.
            2. Simplifies deletion logic, especially when the node to be deleted is the first node.
            3. Reduces the need for special conditions like “if deleting head…”

    📌 Example:

        Original list:
        head → [1] → [2] → [3] → [4] → [5] → null

        With sentinel node added:
        sentinel → [] → [1] → [2] → [3] → [4] → [5] → null
                    ↑
                sentinel.next = head

        Now you can safely delete any node (including head) by modifying sentinel.next or its next pointers.
*/

/*
    📘 Problem: Remove the N-th node from the end of the list. (Two Pass Solution)

        Steps:-

        1️⃣ Create a sentinel node that points to the head.
        2️⃣ Calculate the total length of the list.
        3️⃣ Find the position of the node just before the target:
            prevPosition = length - n
        4️⃣ Traverse to that node (let’s call it prev) and delete prev.next.
        5️⃣ Return the list starting from sentinel.next.
*/

/*
    📘 Input: list = [1, 2, 3, 4, 5], n = 2
    
    🌱 Linked List Before:

        head → [1] → [2] → [3] → [4] → [5] → null

    📋 Goal:

        Remove the 2nd node from the end → That’s node [4]
        Final list should be: [1] → [2] → [3] → [5] → null

    🔁 Dry Run:

        🧩 Step 1: Create sentinel node

            const sentinel = new ListNode(0);
            sentinel.next = head;            

            List now looks like:

            sentinel → [0] → [1] → [2] → [3] → [4] → [5] → null
                              ↑
                             head
    

        🧩 Step 2: Find total length of the list

            let length = 0;
            let current = head;

            while (current) {
                length++;
                current = current.next;
            }
    

            Iteration:

            current = [1] → length = 1
            current = [2] → length = 2
            current = [3] → length = 3
            current = [4] → length = 4
            current = [5] → length = 5
            current = null → done

            ✅ Final length = 5


        🧩 Step 3: Find node before the one to delete

            let prevPosition = length - n; --> 5 - 2 = 3
            let prev = sentinel;
            for (let i = 0; i < 3; i++) {
                prev = prev.next;
            }

            i = 0 → prev = sentinel → [0]
            i = 1 → prev = [1]
            i = 2 → prev = [2]
            i = 3 → prev = [3]

            ✅ So prev = [3] → and prev.next = [4] (which we want to remove)


        🧩 Step 4: Delete the node

            prev.next = prev.next.next; --> [4] is skipped
    
            List becomes: sentinel → [0] → [1] → [2] → [3] → [5] → null
    

        🧩 Step 5: Return new head

            return sentinel.next;

            Returned list:
    
            [1] → [2] → [3] → [5] → null

    ✅ Final Output: [1, 2, 3, 5]
*/

/* Step 1: Define the ListNode class */
class ListNode {
    constructor(val, next) {
        this.val = val === undefined ? 0 : val;
        this.next = next === undefined ? null : next;
    }
};


/* Helper: Convert array to linked list */
const arrayToList = (arr) => {
    let dummy = new ListNode();
    let current = dummy;
    for (let val of arr) {
        current.next = new ListNode(val);
        current = current.next;
    }
    return dummy.next;
};


/* Helper: Convert linked list to array */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};


const removeNthFromEnd = (head, n) => {
    /* 1️⃣ Create sentinel node that points to head */
    const sentinel = new ListNode(0);
    sentinel.next = head;

    /* 2️⃣ Find total length of the list */
    let length = 0;
    let current = head;
    while (current) {
        length++;
        current = current.next;
    }

    /* 3️⃣ Find previous position (node before the one to delete) */
    let prevPosition = length - n;
    let prev = sentinel;
    for (let i = 0; i < prevPosition; i++) {
        prev = prev.next;
    }

    /* 4️⃣ Delete the N-th node from the end */
    prev.next = prev.next.next;

    /* 5️⃣ Return new head (might have changed if head was deleted) */
    return sentinel.next;
};
const list = arrayToList([1, 2, 3, 4, 5]);
const result = removeNthFromEnd(list, 2);
console.log(listToArray(result)); /* Output: [1, 2, 3, 5] */


/*
    ⏱️ Time Complexity: O(n)

        Step 1: Traverse the list once to get the length → O(n)
        Step 2: Traverse again up to the (length - n)th node → O(n) in the worst case
        Step 3: Node deletion is a constant-time operation → O(1)

        ✅ Total: O(n) + O(n) + O(1) → O(n)


    🧠 Space Complexity: O(1)

        - Sentinel node and pointer variables (sentinel, current, prev) use constant space
        - No extra data structures or recursion involved
*/