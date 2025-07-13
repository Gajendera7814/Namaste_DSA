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

    ✅ Converted Linked Lists:

        l1: 2 → 5 → 7 → 8 → null  
        l2: 1 → 3 → 4 → 6 → 9 → 12 → 15 → null
    
        We are using a dummy node approach to simplify head handling.


    🔁 Step-by-Step Dry Run of mergeTwoLists(l1, l2)


    ✅ Initialization

        let dummyNode = new ListNode();  ---> dummyNode → [0] → null
        let curr = dummyNode;


    🧮 Iteration 1: Compare 2 and 1

        l1.val = 2
        l2.val = 1
        

        ✅ 1 < 2 → link l2 to curr.next

        curr.next = l2      ---> dummy → [1]
        l2 = l2.next        ---> l2 → 3
        curr = curr.next    ---> curr → [1]
        

    🧮 Iteration 2: Compare 2 and 3

        l1.val = 2
        l2.val = 3
        

        ✅ 2 < 3 → link l1 to curr.next

        curr.next = l1      ---> 1 → [2]
        l1 = l1.next        ---> l1 → 5
        curr = curr.next    ---> curr → [2]
        

    🧮 Iteration 3: Compare 5 and 3

        ✅ 3 < 5 → link l2

        curr.next = l2      ---> 2 → [3]
        l2 = l2.next        ---> l2 → 4
        curr = curr.next    ---> curr → [3]
        

    🧮 Iteration 4: Compare 5 and 4

        ✅ 4 < 5 → link l2

        curr.next = l2      ---> 3 → [4]
        l2 = l2.next        ---> l2 → 6
        curr = curr.next    ---> curr → [4]
        

    🧮 Iteration 5: Compare 5 and 6

        ✅ 5 < 6 → link l1

        curr.next = l1     ---> 4 → [5]
        l1 = l1.next       ---> l1 → 7
        curr = curr.next   ---> curr → [5]
        

    🧮 Iteration 6: Compare 7 and 6

        ✅ 6 < 7 → link l2

        curr.next = l2     ---> 5 → [6]
        l2 = l2.next       ---> l2 → 9
        curr = curr.next   ---> curr → [6]
        

    🧮 Iteration 7: Compare 7 and 9

        ✅ 7 < 9 → link l1

        curr.next = l1     ---> 6 → [7]
        l1 = l1.next       ---> l1 → 8
        curr = curr.next   ---> curr → [7]
        

    🧮 Iteration 8: Compare 8 and 9

        ✅ 8 < 9 → link l1

        curr.next = l1     ---> 7 → [8]
        l1 = l1.next       ---> l1 → null
        curr = curr.next   ---> curr → [8]
        

    🛑 Now l1 is null

        curr.next = l2  ---> link remaining l2
    

    Remaining l2: 9 → 12 → 15

    ✅ Final Linked List from dummyNode.next:
    
        [1] → [2] → [3] → [4] → [5] → [6] → [7] → [8] → [9] → [12] → [15] → null

    🧾 Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 15]
*/

/*<---------------------------------------------- Using Dummy Node ---------------------------------------------->*/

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
    /* 🔹 Create a dummy node to simplify edge case handling (like starting the list) */
    let dummyNode = new ListNode();

    /* 🔹 curr is a moving pointer that helps build the merged list */
    let curr = dummyNode;

    /* 🔁 Traverse both lists until one becomes null */
    while (l1 !== null && l2 !== null) {
        /* 🔸 Compare current nodes of both lists */
        if (l1.val < l2.val) {
            curr.next = l1;      /* link the smaller node to the merged list */
            l1 = l1.next;        /* move forward in list l1 */
        } else {
            curr.next = l2;      /* link the smaller node from l2 */
            l2 = l2.next;        /* move forward in list l2 */
        }
        curr = curr.next;        /* move the curr pointer forward */
    }

    /* 🔚 At this point, at least one list is exhausted. */
    /* Just attach the remaining part of the other list (already sorted) */
    if (!l1) curr.next = l2;
    if (!l2) curr.next = l1;

    /* 🔁 Return the merged list starting from the node after dummy */
    return dummyNode.next;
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