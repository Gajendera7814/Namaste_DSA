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
    Approach -

    Step 1: Store all nodes of listB in a Set.

    Step 2: Traverse listA and check if any node exists in the Set.
*/


/*
    🔢 Input:

        List A: [4, 1, 8, 4, 5]
        List B: [5, 6, 1]
        Intersection starts at value 8 (3rd node in A)
        So, skipA = 2, skipB = 3


    🔄 After createIntersection(...), the structure looks like:

        List A: 4 → 1 → [8 → 4 → 5]
        List B: 5 → 6 → 1 → [8 → 4 → 5]


    🔗 Both lists share nodes starting from value 8


    🧠 Dry Run Table

        ▶️ Step 1: Store all nodes from List B in a Set

            | Iteration | headB.val | store (Set contents)                   |
            |-----------|-----------|----------------------------------------|
            | 1         | 5         | { [5] }                                |
            | 2         | 6         | { [5], [6] }                           |
            | 3         | 1         | { [5], [6], [1] }                      |
            | 4         | 8         | { [5], [6], [1], [8] }                 |
            | 5         | 4         | { [5], [6], [1], [8], [4] }            |
            | 6         | 5         | { [5], [6], [1], [8], [4], [5] }       |
            | End       | null      | Stop                                   |

            ✅ Now store has all nodes from listB


        ▶️ Step 2: Traverse List A and check against the set

            | Iteration | headA.val |   store.has(headA)   | Action      |
            |-----------|-----------|----------------------|-------------|
            | 1         | 4         | ❌ No                | continue    |
            | 2         | 1         | ❌ No                | continue    |
            | 3         | 8         | ✅ Yes (match found) | return [8]  |

            ✅ Final Output: intersection.val → 8
*/

const getIntersectionNode = (headA, headB) => {
    /* Step 1: Store all nodes of listB in a Set.
    Why? So we can perform constant-time lookups later to check if a node from listA exists in listB. */
    
    let store = new Set();

    while (headB) {
        store.add(headB);
        headB = headB.next;
    }

    /* Step 2: Traverse listA and check if any node exists in the Set.
    If a node from listA is also in listB (same memory reference), that's the intersection. */
    while (headA) {
        if (store.has(headA)) {
            return headA; /* Found the intersection node */
        }
        headA = headA.next;
    }

    return null; /* No intersection found */
};

console.log(getIntersectionNode([4, 1, 8, 4, 5], [5, 6, 1])); /* Output: 8 */

/*
    🕒 Time Complexity: O(n)

        m = number of nodes in list A
        n = number of nodes in list B

        Traverse list B and add to Set: O(n)
        Traverse list A and check Set: O(m)

        Total Time:- O(m + n)

    💾 Space Complexity: O(n)

        set stores all nodes from list B: O(n)
*/