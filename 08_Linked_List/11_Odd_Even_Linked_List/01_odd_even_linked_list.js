/*
    Odd Even Linked List    Leetcode Problem - 328
    <------------------>    <--------------------->

    Given the head of a singly linked list, group all the nodes with odd indices together followed by the nodes with even
    indices, and return the reordered list.

    The first node is considered odd, and the second node is even, and so on.

    Note that the relative order inside both the even and odd groups should remain as it was in the input.

    You must solve the problem in O(1) extra space complexity and O(n) time complexity.

    Example 1:

        Input: head = [1, 2, 3, 4, 5],  Output: [1, 3, 5, 2, 4]
    
    Example 2:

        Input: head = [2, 1, 3, 5, 6, 4, 7],  Output: [2, 3, 6, 7, 1, 5, 4]
*/


/*
    Odd - O, Even - E

     O     E     O     E     O     E     O    ---> Odd Index & Even Index
    [2] → [1] → [3] → [5] → [6] → [4] → [7]
           ↑                             |
           -------------------------------

            O     O     O     O     E     E     E
    head → [2] → [3] → [6] → [7] → [1] → [5] → [4] → null
*/


/*
    ✅ Input: [2, 1, 3, 5, 6, 4, 7]

    This list is: head → [2] → [1] → [3] → [5] → [6] → [4] → [7] → null

    🎯 Goal:

    Group odd-indexed nodes first, then even-indexed nodes, preserving their relative order.

        * 1st node: 2 (odd)
        * 2nd node: 1 (even)
        * 3rd node: 3 (odd)
        * 4th node: 5 (even)
        * 5th node: 6 (odd)
        * 6th node: 4 (even)
        * 7th node: 7 (odd)

        ✅ Expected Output: [2, 3, 6, 7, 1, 5, 4]

    🔁 Dry Run Step-by-Step

        Initial Pointers:

        odd        → [2]
        even       → [1]
        evenStart  → [1]

    🔂 Iteration 1:

        odd.next = even.next;   ---> [2].next → [3]
        odd = odd.next;         ---> odd → [3]

        even.next = odd.next;   ---> [1].next → [5]
        even = even.next;       ---> even → [5]

        Updated list:

        [2] → [3] → [5] → [6] → [4] → [7]
                \
                [1] → [5] → [6] → [4] → [7]

        odd → [3]
        even → [5]


    🔂 Iteration 2:

        odd.next = even.next;   ---> [3].next → [6]
        odd = odd.next;         ---> odd → [6]

        even.next = odd.next;   ---> [5].next → [4]
        even = even.next;       ---> even → [4]

        Updated list:

        [2] → [3] → [6] → [4] → [7]
                    \
                    [1] → [5] → [4] → [7]

        odd → [6]
        even → [4]


    🔂 Iteration 3:

        odd.next = even.next;   ---> [6].next → [7]
        odd = odd.next;         ---> odd → [7]

        even.next = odd.next;   ---> [4].next → null
        even = even.next;       ---> even → null → loop ends

        Updated list:

        [2] → [3] → [6] → [7]
                        \
                        [1] → [5] → [4]

        odd → [7]
        even → null


    🔚 After Loop:

        odd.next = evenStart; ---> [7].next → [1]

    ✅ Final list: [2] → [3] → [6] → [7] → [1] → [5] → [4] → null
    🟢 Final Output: [2, 3, 6, 7, 1, 5, 4]
*/


/* Step 1: Define the ListNode class */
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
};


/* Step 2: Convert an array to a linked list */
const arrayToList = (arr) => {
    const dummy = new ListNode(0);
    let current = dummy;
    for (const num of arr) {
        current.next = new ListNode(num);
        current = current.next;
    }
    return dummy.next;
};


/* Step 3: Convert a linked list to an array */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};


/* Step 4: Group odd and even indexed nodes */
const oddEvenList = (head) => {
    if (!head || !head.next) return head;

    let odd = head;             /* pointer to odd-indexed nodes */
    let even = head.next;       /* pointer to even-indexed nodes */
    let evenStart = even;       /* save the start of even list */

    while (even && even.next) {
        odd.next = even.next;   /* link current odd to next odd */
        odd = odd.next;         /* move odd forward */
        even.next = odd.next;   /* link current even to next even */
        even = even.next;       /* move even forward */
    }

    odd.next = evenStart;       /* attach even list after odd list */
    return head;
};
const inputList = arrayToList([2, 1, 3, 5, 6, 4, 7]);
const resultList = oddEvenList(inputList);
console.log(listToArray(resultList)); /* Output: [2, 3, 6, 7, 1, 5, 4] */

console.log(listToArray(oddEvenList(arrayToList([1, 2, 3, 4, 5])))); /* Output: [1, 3, 5, 2, 4] */


/*
    ⏱️ Time Complexity: O(n), where n is the number of nodes in the list.

        The loop: while (even && even.next) { ... }

            - runs once for each node, visiting each node at most once.
            - Each node is processed either as odd or even, and all next pointers are rearranged in constant time.

    🧠 Space Complexity: O(1)

        - The algorithm uses a fixed number of pointers: odd, even, evenStart
        - No recursion, no arrays, no additional data structures
*/