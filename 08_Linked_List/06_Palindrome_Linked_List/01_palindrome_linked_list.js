/*
    Palindrome Linked List    Leetcode Problem - 234
    <-------------------->    <--------------------->

    Given the head of a singly linked list, return true if it is a palindrome or false otherwise.

    Example 1:

        [1] ---> [2] ---> [2] ---> [1] ---> null

        Input: head = [1, 2, 2, 1],  Output: true

    Example 2:

        [1] ---> [2] ---> null

        Input: head = [1, 2],  Output: false
*/

/*
    Approach -

    Step 1: Using Slow and Fast Pointer approach to find the middle of the linked list

        - The slow pointer moves one step at a time, fast moves two — when fast reaches the end, slow will be at the midpoint.

    Step 2: Reverse the second half of the list.

        - This allows us to compare the first half with the reversed second half.

    Step 3: Compare the first and second halves node by node.
*/


/*
    🔧 Setup: Convert array to Linked List

        Input: arrayToLinkedList([1, 2, 3, 2, 1])

    The resulting linked list looks like:

        [1] → [2] → [3] → [2] → [1] → null


    🧠 Step 1: Find the Middle (slow/fast pointer)

        Initial:

            slowPointer = [1]
            fastPointer = [1]

        Loop:

            1. slow = [2], fast = [3]
            2. slow = [3], fast = [1]
            3. fastPointer.next.next == null → loop stops

        ✅ slowPointer is now at the middle node → [3]


    🔁 Step 2: Reverse the second half

        Now we reverse from [3] → [2] → [1] onward (starting at slowPointer).

        Before Reversal: [3] → [2] → [1] → null

        Reversal Progress:

        🔴 Iteration 1:

            curr = [3], prev = null
            temp = [2]
            curr.next = null
            prev = [3]

        🔴 Iteration 2:

           curr = [2], prev = [3]
           temp = [1]
           curr.next = [3]
           prev = [2]

        🔴 Iteration 3:

            curr = [1], prev = [2]
            temp = null
            curr.next = [2]
            prev = [1]

        ✅ Reversed second half: [1] → [2] → [3] → null


    🔍 Step 3: Compare First Half vs Reversed Second Half

        🟡 First pointer starts at:

            firstList = [1] → [2] → [3]

        🟡 Second pointer starts at:

            secondList = [1] → [2] → [3]


        Comparisons:

            1 === 1 ✅
            2 === 2 ✅
            3 === 3 ✅

        All values match → palindrome ✅

    🟢 Final Output: true
*/


/* ListNode class definition */
class ListNode {
    constructor(val, next) {
        this.val = val;
        this.next = next;
    }
};

/* Convert array to linked list */
const arrayToLinkedList = (arr) => {
    let dummy = new ListNode();
    let current = dummy;
    for (let val of arr) {
        current.next = new ListNode(val);
        current = current.next;
    }
    return dummy.next;
};

const isPalindrome = (head) => {
    /* Step 1: Find the middle of the linked list using slow and fast pointers.
    The slow pointer moves one step at a time, fast moves two — when fast reaches the end, slow will be at the midpoint. */
    let slowPointer = head;
    let fastPointer = head;

    while (fastPointer && fastPointer.next) {
        slowPointer = slowPointer.next;
        fastPointer = fastPointer.next.next;
    }
    /* Now, slowPointer is pointing to the middle of the list. */


    /* Step 2: Reverse the second half of the list.
    This allows us to compare the first half with the reversed second half. */
    let prev = null;
    let curr = slowPointer;

    while (curr) {
        let temp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = temp;
    }
    /* Now, 'prev' is the head of the reversed second half. */

    /* Step 3: Compare the first and second halves node by node. */
    let firstList = head;
    let secondList = prev;

    while (secondList) {
        if (firstList.val !== secondList.val) {
            return false; /* Mismatch found — not a palindrome */
        }
        firstList = firstList.next;
        secondList = secondList.next;
    }

    return true; /* All values matched — it's a palindrome */
};
const head = arrayToLinkedList([1, 2, 3, 2, 1]);
console.log(isPalindrome(head)); // Output: true

/*
    🕒 Time Complexity: O(n)

        Let's break it down step by step:

            1. Finding the middle of the list:-  while (fastPointer && fastPointer.next)

                - You iterate through half of the list.
                Time: O(n/2) → simplifies to O(n)

            2. Reversing the second half:-  while (curr)

                - You reverse half of the list.
                Time: O(n/2) → simplifies to O(n)

            3. Comparing two halves:-  while (secondList)

                - Again, comparing half the list.
                Time: O(n/2) → simplifies to O(n)

        ✅ Total Time Complexity: O(n) + O(n) + O(n) = O(3n) ~ O(n)

        Because all steps are linear (and run separately), total time is linear in the number of nodes.


    💾 Space Complexity: O(1) (Constant)

        - You're using only a few pointers (slowPointer, fastPointer, prev, curr, etc.).
        - No recursive stack or auxiliary data structures are used.
*/