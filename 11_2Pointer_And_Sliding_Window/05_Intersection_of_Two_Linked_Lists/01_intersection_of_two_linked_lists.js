/*
    Intersection of Two Linked Lists     Leetcode Problem - 160
    <------------------------------>     <--------------------->

    Given the heads of two singly linked-lists headA and headB, return the node at which the two lists intersect. 
    If the two linked lists have no intersection at all, return null.

    Example 1:

        Input: intersectVal = 8, listA = [4, 1, 8, 4, 5], listB = [5, 6, 1, 8, 4, 5], skipA = 2, skipB = 3
        Output: Intersected at '8'

    Example 2:

        Input: intersectVal = 2, listA = [1, 9, 1, 2, 4], listB = [3, 2, 4], skipA = 3, skipB = 1
        Output: Intersected at '2'

    Example 3:

        Input: intersectVal = 0, listA = [2, 6, 4], listB = [1, 5], skipA = 3, skipB = 2
        Output: No intersection
*/

/*
    Approach:-
    
        We use two pointers pA and pB, starting at headA and headB.

        - Move both pointers one step at a time.
        - When either pointer reaches the end, redirect it to the other list's head.
        - If the lists intersect, the pointers will meet at the intersection node.
        - If they don’t intersect, both will eventually become null after traversing both lists.
*/


/*<--------------------------------------------- Approach 1 Using Pointer -------------------------------------------->*/

const intersectionOfTwoNode = (headA, headB) => {
    /* Step 1: Count length of list A */
    let n = 0;
    let p1 = headA;
    while (p1) {
        n++;                 /* Count nodes in list A */
        p1 = p1.next;        /* Move to next node */
    }

    /* Step 2: Count length of list B */
    let m = 0;
    let p2 = headB;
    while (p2) {
        m++;                 /* Count nodes in list B */
        p2 = p2.next;        /* Move to next node */
    }

    /* Step 3: Align both pointers to the same starting point from tail */
    let diff = Math.abs(n - m);  /* Difference in lengths */

    /* Always move the pointer of the longer list ahead by the difference */
    if (n > m) {
        for (let i = 0; i < diff; i++) {
            headA = headA.next;
        }
    } else {
        for (let i = 0; i < diff; i++) {
            headB = headB.next;
        }
    }

    /* Step 4: Move both pointers together until they meet (or reach null) */
    p1 = headA;
    p2 = headB;
    while (p1 !== p2) {
        p1 = p1.next;
        p2 = p2.next;
    }

    /* If intersection exists, return the node, else null */
    return p1;
};
console.log(intersectionOfTwoNode([4, 1, 8, 4, 5], [5, 6, 1]));

/*
    ⏱️ Time Complexity: O(n + m)

        Counting length of both lists: O(n + m)
        Moving ahead by diff: O(diff) = at most O(n or m)
        Traversing to find intersection: O(min(n, m))

    📦 Space Complexity: O(1)

        Only uses constant extra space (a few pointers and counters).
*/




/*<--------------------------------------------- Approach 2 Optimize way -------------------------------------------->*/

const getIntersectionNode = (headA, headB) => {
    let pA = headA;
    let pB = headB;

    while(pA != pB) {
        pA = pA == null ? headB : pA.next;
        pB = pB == null ? headA : pB.next;
    }
    return pA;
};
console.log(getIntersectionNode([4, 1, 8, 4, 5], [5, 6, 1]));
