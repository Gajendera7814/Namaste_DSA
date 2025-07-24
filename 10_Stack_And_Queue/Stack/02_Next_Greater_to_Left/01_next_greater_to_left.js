/*
    Next Greater to Left
    <------------------->

    The Next greater Element for an element x is the first greater element on the left side of x in the array. Elements for 
    which no greater element exist, consider the next greater element as -1. 

    Example -

        Input: [1, 3, 2, 4],  Output: [-1, -1, 3, -1]

        1 -–>  -1
        3 -–>  -1
        2 -–>   3
        4 -–>  -1
*/

/*<-------------------------------------------------- Brute Force -------------------------------------------------->*/

/*
    Approach :-  

    - Traverse the array from left to right.
    - For each element at index i, check all elements before it (j = i - 1 to 0).
    - If a greater element is found, store it and break the loop.
    - If no greater element exists, store -1.

    Input: [1, 3, 2, 4]

    |   Index (i)  |  Element (arr[i]) |            Compare with (j -→ i - 1 to 0)           | Next Greater to Left |    Result Array   |
    |--------------|-------------------|-----------------------------------------------------|----------------------|-------------------|
    | 0            | 1                 | No elements to the left                             | -1                   | [-1]              |
    | 1            | 3                 | 1 (Not greater)                                     | -1                   | [-1, -1]          |
    | 2            | 2                 | 3 (Greater)                                         | 3                    | [-1, -1, 3]       |
    | 3            | 4                 | 2 (Not greater) → 3 (Not greater) → 1 (Not greater) | -1                   | [-1, -1, 3, -1]   |

    Final Output: [-1, -1, 3, -1]
*/

const nextGreatertoLeft = (arr) =>{
    let result = [];

    for(let i = 0; i < arr.length; i++){
        let nextGreater = -1;
        for(let j = i - 1; j >= 0; j--){
            if(arr[j] > arr[i]){
                nextGreater = arr[j];
                break;
            }
        }
        result.push(nextGreater);
    }
    return result;
};
console.log(nextGreatertoLeft([1, 3, 2, 4]));

/*
    Time Complexity:  O(n²)
    Space Complexity: O(n)
*/




/*<-------------------------------------------------- Using Stack -------------------------------------------------->*/

/*
    Approach -

    1. If the stack is empty: No greater element exists → Push -1 to result.
    2. If stack’s top is greater than current element: The top is the answer → Push to result.
    3. If stack’s top is smaller: 
        - Pop smaller elements from the stack until
            1. If the stack is empty
            2. If stack’s top is greater than current element
*/

/*
    Changes:-

    1. loop start from 0 to n (and stack store value from i = 0)
    2. no need to reverse
*/

/*
    Input: [1, 3, 2, 4]

    | Index (i) | arr[i] | Stack (before) |                                Action Taken                                 |     Result      |  Stack (after)  |
    | ----------|--------|----------------|-----------------------------------------------------------------------------|-----------------|-----------------|
    | 0         | 1      | []             | Stack empty → push -1 to result                                             | [-1]            | [1]             |
    | 1         | 3      | [1]            | Top = 1 ≤ 3 → pop 1 → stack empty → push -1 to result                       | [-1, -1]        | [3]             |
    | 2         | 2      | [3]            | Top = 3 > 2 → push 3 to result                                              | [-1, -1, 3]     | [3, 2]          |
    | 3         | 4      | [3, 2]         | Top = 2 ≤ 4 → pop 2 → Top = 3 ≤ 4 → pop 3 → stack empty → push -1 to result | [-1, -1, 3, -1] | [4]             |

    ✅ Final Output: [-1, -1, 3, -1]
*/

const nextGreaterToLeft = (arr) => { 
    let stack = [];
    let result = []; /* Result array to store the next greater element to the left */
    
    /* Helper function to get the top element of the stack */
    const top = (stack) => {  
        return stack[stack.length - 1]; /* Returns the last element of the stack */
    };
    
    for (let i = 0; i < arr.length; i++) {
        /* If stack is empty, no greater element to the left */
        if (stack.length === 0) {  
            result.push(-1);
        }

        /* If stack top is greater than current element */
        else if (stack.length > 0 && top(stack) > arr[i]) {
            result.push(top(stack));
        }

        /* If stack top is less than or equal to current element */
        else if (stack.length > 0 && top(stack) <= arr[i]) {
            /* Pop elements from the stack until a greater element is found */
            while (stack.length > 0 && top(stack) <= arr[i]) {
                stack.pop();
            }

            if (stack.length === 0) {
                result.push(-1);
            } else {
                result.push(top(stack));
            }
        }
        stack.push(arr[i]);
    }
    return result; 
};
console.log(nextGreaterToLeft([1, 3, 2, 4])); // Output: [-1, -1, 3, -1]

/*
    ✅ Code Summary:

        For each element in the array:

        1. You may push it to the stack.
        2. You may pop elements from the stack until a greater element is found.


    🔍 Time Complexity:

        Let n be the length of the array.

        - Each element is pushed to the stack once.
        - Each element is popped from the stack at most once.

        Hence, total operations (push + pop) across all elements = O(n).

        ✅ Time Complexity: O(n)


    💾 Space Complexity:

        You use:

        stack → stores at most n elements → O(n)
        result → stores result for n elements → O(n)

    ✅ Space Complexity: O(n)
*/
