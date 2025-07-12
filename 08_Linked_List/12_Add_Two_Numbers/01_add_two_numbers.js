/*
    Add Two Numbers    Leetcode Problem - 2
    <-------------->   <------------------->

    You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order,
    and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

    You may assume the two numbers do not contain any leading zero, except the number 0 itself.

    Example 1:

        Input: l1 = [2, 4, 3], l2 = [5, 6, 4]
        Output: [7, 0, 8]

        Explanation: 342 + 465 = 807.

    Example 2:

        Input: l1 = [0], l2 = [0]
        Output: [0]

    Example 3:

        Input: l1 = [9, 9, 9, 9, 9, 9, 9], l2 = [9, 9, 9, 9]
        Output: [8, 9, 9, 9, 0, 0, 0, 1]
*/


/*
    list1 = [3, 4, 9]     ---> represents the number 943
    list2 = [4, 8, 1, 9]  ---> represents the number 9184

    We are adding two numbers where digits are stored in reverse order, meaning:
    
    Input:  [3, 4, 9]  →  943
        + [4, 8, 1, 9] → 9184
        ------------------------
        = 10127       → Output: [7, 2, 1, 0, 1]
    

    🔁 Step-by-Step Dry Run:

        We'll process each digit from the least significant (head of the list) and manage the carry as we go.

    📍 Initial State:

        carry = 0
        ans = dummy node (0)
        ansHead = ans
        
    ▶️ Iteration 1:

        l1.val = 3
        l2.val = 4
        carry = 0

        sum = 3 + 4 + 0 = 7
        carry = 0
        digit = 7

        Create new node: [7]
        Result List: [7]
        Move to next nodes: l1 → 4, l2 → 8


    ▶️ Iteration 2:

        l1.val = 4
        l2.val = 8
        carry = 0

        sum = 4 + 8 + 0 = 12
        carry = 1
        digit = 2

        Create new node: [2]
        Result List: [7 → 2]
        Move to next: l1 → 9, l2 → 1


    ▶️ Iteration 3:

        l1.val = 9
        l2.val = 1
        carry = 1

        sum = 9 + 1 + 1 = 11
        carry = 1
        digit = 1

        Create new node: [1]
        Result List: [7 → 2 → 1]
        Move to next: l1 → null, l2 → 9


    ▶️ Iteration 4:
    
        l1 is null → l1.val = 0
        l2.val = 9
        carry = 1

        sum = 0 + 9 + 1 = 10
        carry = 1
        digit = 0

        Create new node: [0]
        Result List: [7 → 2 → 1 → 0]
        Move to next: l1 → null, l2 → null


    ▶️ Iteration 5 (Only carry left):

        
        l1 is null
        l2 is null
        carry = 1

        sum = 0 + 0 + 1 = 1
        carry = 0
        digit = 1

        Create new node: [1]
        Result List: [7 → 2 → 1 → 0 → 1]
        Now: l1 = null, l2 = null, carry = 0 → loop ends


    🟢 Final Result: [7, 2, 1, 0, 1]
    
        Which represents 10127 in reversed digit format, and matches 943 + 9184.


    🔚 Final Linked List: dummy → [7] → [2] → [1] → [0] → [1] → null
    
    Returning dummy.next gives the result.
*/

/* Step 1: Define ListNode */
class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
};


/* Step 2: Convert array to linked list */
const arrayToList = (arr) => {
    const dummy = new ListNode();
    let current = dummy;
    for (const num of arr) {
        current.next = new ListNode(num);
        current = current.next;
    }
    return dummy.next;
};


/* Step 3: Convert linked list back to array */
const listToArray = (head) => {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
};


/* Step 4: Add two numbers represented by linked lists */
const addTwoNumbers = (l1, l2) => {
    /* 🔹 Create a dummy node to simplify edge case handling (like first node creation) */
    let ans = new ListNode();

    /* 🔹 Keep a reference to the head of the resulting list */
    let ansHead = ans;

    /* 🔹 Initialize carry to handle cases where sum >= 10 */
    let carry = 0;

    /* 🔁 Loop until all nodes are processed from l1 and l2, and carry is 0 */
    while (l1 || l2 || carry) {
        /*
            🔸 l1 ? l1.val : 0 → Use 0 if l1 has no more digits (i.e., null)
            🔸 l2 ? l2.val : 0 → Same for l2
            🔸 carry → Add any leftover from previous addition
        */
        let sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

        /* 🔸 If sum is >= 10, set carry to 1 for the next digit */
        carry = Math.floor(sum / 10);

        /* 🔸 Get the digit to store at current position (0–9) */
        let digit = sum % 10;

        /* 🔸 Append this digit as a new node to the result list */
        ans.next = new ListNode(digit);

        /* 🔸 Move ans pointer forward to build the next node */
        ans = ans.next;

        /* 🔸 Move l1 and l2 forward if they are not null */
        l1 = l1 && l1.next;
        l2 = l2 && l2.next;
    }

    /* 🔚 Return the next of dummy node (actual head of result list) */
    return ansHead.next;
};
const list1 = arrayToList([3, 4, 9]);
const list2 = arrayToList([4, 8, 1, 9]);
const result = addTwoNumbers(list1, list2);
console.log(listToArray(result)); /* Output: [7, 2, 1, 0, 1] */


/*
    ⏱️ Time Complexity: O(max(m, n))

        Where: m is the length of l1, n is the length of l2

        Why?

        - The loop runs once per digit in the longer list (l1 or l2)
        - You may have one extra iteration if a carry remains after the last digit

        ✅ So, total iterations ≈ max(m, n) + 1 → still O(max(m, n))


    🧠 Space Complexity: O(max(m, n))

        - For each digit processed, we create a new node in the result linked list
        - In the worst case, result has max(m, n) + 1 nodes (if there's a final carry)

        ✅ So, space used by the result list is also O(max(m, n))

    > 📌 No extra arrays, maps, or recursion used — only linked list nodes.
*/