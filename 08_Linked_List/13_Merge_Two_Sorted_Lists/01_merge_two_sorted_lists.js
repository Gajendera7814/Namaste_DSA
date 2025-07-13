/*
    Merge Two Sorted Lists    Leetcode Problem - 21
    <--------------------->   <-------------------->

    You are given the heads of two sorted linked lists list1 and list2.

    Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.

    Return the head of the merged linked list.


    Example 1:

        Input: list1 = [1, 2, 4], list2 = [1, 3, 4]
        Output: [1, 1, 2, 3, 4, 4]

    Example 2:

        Input: list1 = [], list2 = []
        Output: []

    Example 3:

        Input: list1 = [], list2 = [0]
        Output: [0]
*/


/*
    list1 = [2, 5, 7, 8],  list2 = [1, 3, 4, 6, 9, 12, 15]

    🧾 Linked List Representation (before merging):
        
        l1: 2 → 5 → 7 → 8 → null
        l2: 1 → 3 → 4 → 6 → 9 → 12 → 15 → null


    🔹 Step 1: Compare first nodes (2 and 1)

        l1.val = 2
        l2.val = 1
        
        ✅ 1 < 2 → curr = l2, move l2 to 3

        start = curr = 1
        curr: currently points to 1


    🔄 Step 2: Compare l1:2 and l2:3

        l1.val = 2
        l2.val = 3

        ✅ 2 < 3 → attach l1 to curr.next, move l1 to 5, curr = 2

        List so far: 1 → 2


    🔄 Step 3: Compare l1:5 and l2:3

        l1.val = 5
        l2.val = 3

        ✅ 3 < 5 → attach l2, move l2 to 4, curr = 3

        List so far: 1 → 2 → 3


    🔄 Step 4: Compare l1:5 and l2:4

        l1.val = 5
        l2.val = 4

        ✅ 4 < 5 → attach l2, move l2 to 6, curr = 4

        List so far: 1 → 2 → 3 → 4


    🔄 Step 5: Compare l1:5 and l2:6

        l1.val = 5
        l2.val = 6

        ✅ 5 < 6 → attach l1, move l1 to 7, curr = 5

        List so far: 1 → 2 → 3 → 4 → 5


    🔄 Step 6: Compare l1:7 and l2:6

        l1.val = 7
        l2.val = 6
        

        ✅ 6 < 7 → attach l2, move l2 to 9, curr = 6

        List so far: 1 → 2 → 3 → 4 → 5 → 6


    🔄 Step 7: Compare l1:7 and l2:9

        l1.val = 7
        l2.val = 9
        

        ✅ 7 < 9 → attach l1, move l1 to 8, curr = 7

        List so far: 1 → 2 → 3 → 4 → 5 → 6 → 7


    🔄 Step 8: Compare l1:8 and l2:9

        l1.val = 8
        l2.val = 9
        

        ✅ 8 < 9 → attach l1, move l1 to null, curr = 8

        List so far: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8


    🔚 l1 is now null

        curr.next = l2 (remaining l2 is: 9 → 12 → 15)
    
        Final merged list: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 12 → 15 → null


    ✅ Final Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 15]
*/


/* Step 1: Define ListNode class for Linked List nodes */
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
};

/* Step 2: Helper - Convert array to linked list */
const arrayToList = (arr) => {
    const dummy = new ListNode();
    let current = dummy;
    for (const num of arr) {
        current.next = new ListNode(num);
        current = current.next;
    }
    return dummy.next;
};

/* Step 3: Helper - Convert linked list to array (for output readability) */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};

/* Step 4: Merge two sorted linked lists */
const mergeTwoLists = (l1, l2) => {
    /* Edge case: If any list is empty, return the other */
    if (!l1) return l2;
    if (!l2) return l1;

    let curr = null;

    /* Decide starting node based on smaller value */
    if (l1.val < l2.val) {
        curr = l1;
        l1 = l1.next;
    } else {
        curr = l2;
        l2 = l2.next;
    }

    /* 'start' keeps track of the head of the final merged list */
    let start = curr;

    /* Main loop: Compare nodes and build the list */
    while (l1 !== null && l2 !== null) {
        if (l1.val < l2.val) {
            curr.next = l1;  /* link smaller node */
            l1 = l1.next;    /* move pointer forward */
        } else {
            curr.next = l2;
            l2 = l2.next;
        }
        curr = curr.next;    /* move current pointer forward */
    }

    /* If one list is exhausted, attach the rest of the other list */
    if (!l1) {
        curr.next = l2;
    }
    if (!l2) {
        curr.next = l1;
    }

    return start;
};
const list1 = arrayToList([2, 5, 7, 8]);
const list2 = arrayToList([1, 3, 4, 6, 9, 12, 15]);
const result = mergeTwoLists(list1, list2);
console.log(listToArray(result));  /* Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 15] */


/*
    ⏱️ Time Complexity: O(m + n),  where m = number of nodes in l1, n = number of nodes in l2

        Why?

        - We traverse each node of both lists exactly once
        - In each iteration of the loop, either l1 or l2 moves forward

        ✅ So total operations ≈ m + n → O(m + n)


    🧠 Space Complexity: O(1)

        Why?

        - We are not creating any new nodes
        - Just rearranging .next pointers of existing nodes
        - Using a constant number of pointers (curr, start, l1, l2)

        ✅ So no extra space proportional to input size → O(1)
*/