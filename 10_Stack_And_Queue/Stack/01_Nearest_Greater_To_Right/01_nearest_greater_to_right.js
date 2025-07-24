/*
    Nearest Greater to Right  OR  Next Largest element
    <------------------------------------------------>

    The Next greater Element for an element x is the first greater element on the right side of x in the array. Elements for 
    which no greater element exist, consider the next greater element as -1. 

    Example - 1

        Input: [4, 5, 2, 25],  Output: [5, 25, 25, -1]

            4 -–>  5
            5 -–>  25
            2 -–>  25
            25  -–>  -1
        
        Explanation: except 25 every element has an element greater than them present on the right side, return -1

    Example - 2

        Input: [13, 7, 6 , 12], Output: [-1, 12, 12, -1]

            13 -–>  -1
            7  -–>  12
            6  -–>  12
            12 -–>  -1
        
        Explanation: 13 and 12 don’t have any element greater than them present on the right side, return -1
*/

/*
    Note - How do we identify where we use stack - If j depends on i, then a stack can be a suitable choice.
*/


/*<-------------------------------------------------- Brute Force -------------------------------------------------->*/

/*
    Input: [4, 5, 2, 10, 8]

    |  i (Current Element) |  j (Checking Right Elements) |  arr[j] > arr[i]? | nextGreater (Updated Value) |   Final Result Array  |
    |----------------------|------------------------------|-------------------|-----------------------------|-----------------------|
    |   4 (i = 0)          |    5 (j = 1)                 | ✅ Yes            |     5                       |   [5]                 |
    |   5 (i = 1)          |    2 (j = 2)                 | ❌ No             |     -1                      |   [5]                 |
    |                      |    10 (j = 3)                | ✅ Yes            |     10                      |   [5, 10]             |
    |   2 (i = 2)          |    10 (j = 3)                | ✅ Yes            |     10                      |   [5, 10, 10]         |
    |   10 (i = 3)         |    8 (j = 4)                 | ❌ No             |     -1                      |   [5, 10, 10, -1]     |
    |   8 (i = 4)          |    (No elements right)       | -                  |    -1                       |  [5, 10, 10, -1, -1]  |

    Final Output: [5, 10, 10, -1, -1]
*/

const nearestGreaterToRights = (arr) => {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        let nextGreater = -1; 
        for (let j = i + 1; j < arr.length; j++) { /* Since j depends on i, we can use a stack. */
            if (arr[j] > arr[i]) {
                nextGreater = arr[j];
                break;
            }
        }
        result.push(nextGreater);
    }
    return result;
}
console.log(nearestGreaterToRights([4, 5, 2, 10, 8])); /* Output: [5, 10, 10, -1, -1] */

/*
    Time Complexity - O(n²) (Nested loop → each element is compared with the remaining elements)
    Space Complexity - O(n) (Result array storing the nearest greater elements)
*/




/*<-------------------------------------------------- Using Stack -------------------------------------------------->*/

/*
    Approach -

        1. if stack empty ---> push -1 inside stack

        2. stack.top() > arr[i] ---> push stack.top() value inside stack.

        3. stack.top <= arr[i] ---> Do stack.pop() (2 Possiblity happens)
            
            1. if stack is empty
            2. if stack.top() <= arr[i]

    Note --> for loop depends on stack direction.
*/


/*
    How the Algorithm Works -

    The Nearest Greater to Right (NGR) problem finds the nearest greater element to the right for each element in 
    an array using a monotonic decreasing stack.

        Key Idea -

        1. Iterate from right to left (so we process elements in the correct order).
        2. Use a stack to keep track of greater elements.
        3. For each element:
            - If the stack is empty: No greater element exists → Push -1 to result.
            - If stack’s top is greater than current element: The top is the answer → Push to result.
            - If stack’s top is smaller: Pop smaller elements from the stack until we find a greater one.
            - Push the current element to the stack as a potential NGR for future elements.
        4. Reverse the result at the end since we processed elements from right to left.


    Input: [4, 5, 2, 10, 8]

    | i (Element) | Stack Before |                   Action                      |  Stack After  |  result (Before Reverse)  |
    |-------------|--------------|-----------------------------------------------|---------------|---------------------------|
    |    8        |   []         | Stack empty, push -1                          | [8]           | [-1]                      |
    |    10       |   [8]        | Pop 8 (<= 10), Stack empty -→ -1              | [10]          | [-1, -1]                  |
    |    2        |   [10]       | Top (10) is greater -→ Push 10                | [10, 2]       | [-1, -1, 10]              |
    |    5        |   [10, 2]    | Pop 2 (<= 5), Top (10) is greater -→ Push 10  | [10, 5]       | [-1, -1, 10, 10]          |
    |    4        |   [10, 5]    | Top (5) is greater- → Push 5                  | [10, 5, 4]    | [-1, -1, 10, 10, 5]       |

    Final Result: [-1, -1, 10, 10, 5] 
    
    Reverse the result -→ [5, 10, 10, -1, -1]
*/

const nearestGreaterToRight = (arr) => {
    let stack = [];
    let result = [];

    /* Helper function to get the top element of the stack */
    const top = (stack) => {
        return stack[stack.length - 1];
    };

    /* Traverse the array from right to left */
    for (let i = arr.length - 1; i >= 0; i--) {
        /* If the stack is empty, no greater element exists to the right */
        if (stack.length === 0) {
            result.push(-1);
        }

        /* If the top of the stack is greater than the current element */
        else if (stack.length > 0 && top(stack) > arr[i]) {
            result.push(top(stack));
        }

        /* If the top of the stack is less than or equal to the current element */
        else if (stack.length > 0 && top(stack) <= arr[i]) {
            /* Pop elements from the stack until we find a greater element */
            while (stack.length > 0 && top(stack) <= arr[i]) {
                stack.pop();
            }

            /* If the stack is empty after popping, no greater element exists */
            if (stack.length === 0) {
                result.push(-1);
            } else {
                /* If a greater element is found, push it to the result */
                result.push(top(stack));
            }
        }

        /* Push the current element to the stack as it might be the next greater for future elements */
        stack.push(arr[i]);
    };

    /* Reverse the result array to match the original left-to-right order */
    return result.reverse();
};
console.log(nearestGreaterToRight([4, 5, 2, 10, 8]));  /* Output: [5, 10, 10, -1, -1] */


/*
    🔁 Time Complexity: O(n)

        - Each element is pushed to the stack once and popped at most once.

        - The while loop may seem to suggest worse complexity, but amortized analysis shows:

            - In total, across all iterations, the number of stack.pop() operations will not exceed n.

        - So the entire loop runs in linear time relative to the input array.


    💾 Space Complexity: O(n)

        - The stack may hold up to n elements in the worst case (e.g., strictly decreasing array).
        - The result array also holds n elements.
*/