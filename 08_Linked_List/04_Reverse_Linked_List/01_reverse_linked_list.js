/*
    Reverse Linked List    Leetcode Problem - 206
    <------------------>   <--------------------->

    Given the head of a singly linked list, reverse the list, and return the reversed list.

    Input: head = [1, 2, 3, 4, 5],  Output: [5, 4, 3, 2, 1]

    Input: head = [1, 2],  Output: [2, 1]

    Input: head = [],  Output: []
*/

/*
    📊 Dry Run Table

    Let's trace how pointers prev, curr, and temp change in each iteration.

    | Step | curr.val | temp.val | prev.val (after update) | Reversed List So Far (prev → …)     |
    |------|----------|----------|-------------------------|-------------------------------------|
    | Init | 1        | 2        | null                    | null                                |
    | 1    | 1        | 2        | 1                       | 1 → null                            |
    | 2    | 2        | 3        | 2                       | 2 → 1 → null                        |
    | 3    | 3        | 4        | 3                       | 3 → 2 → 1 → null                    |
    | 4    | 4        | 5        | 4                       | 4 → 3 → 2 → 1 → null                |
    | 5    | 5        | null     | 5                       | 5 → 4 → 3 → 2 → 1 → null            |
    | End  | null     | -        | -                       | return prev (head of reversed list) |


    🔁 Final Reversed List: prev now points to the head of the new reversed list: 5 → 4 → 3 → 2 → 1 → null


    🧠 Pointer Meaning at Each Step

    | Pointer |                               Meaning                                      |
    |---------|--------------------------------------------------------------------------- |
    |  curr   | The node currently being processed                                         |
    |  temp   | Stores the next node temporarily (so we don’t lose access after reversing) |
    |  prev   | Head of the reversed list built so far                                     |
*/


/* ListNode class definition */
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
};


/* Convert array to linked list */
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


/* Convert linked list to array for easy display */
const listToArray = (head) => {
    const result = [];
    while (head !== null) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};


const reverseList = (head) => {
    let prev = null;
    let curr = head;

    while (curr != null) {
        let temp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = temp;
    }

    return prev;
};
const head = arrayToList([1, 2, 3, 4, 5]);
const reversed = reverseList(head);
console.log(listToArray(reversed));  /* Output: [5, 4, 3, 2, 1] */


/*
    ⏱️ Time Complexity: O(n), Where n is the number of nodes in the linked list.

        - The function processes each node exactly once.
        - In each iteration, we:

            - store curr.next in temp,
            - reverse the pointer,
            - advance both prev and curr.

        👉 Total work per node is constant, and there are n nodes.


    🧠 Space Complexity: O(1)

        - The function uses only a fixed number of pointers: prev, curr, temp.
        - It does not allocate any new data structures or make recursive calls.

        ✅ Space Complexity = O(1), (Constant space regardless of input size)
*/