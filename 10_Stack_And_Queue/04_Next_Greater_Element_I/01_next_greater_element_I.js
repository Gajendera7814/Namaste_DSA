/*
    Next Greater Element I     Leetcode Problem - 496
    <-------------------->     <--------------------->

    The next greater element of some element x in an array is the first greater element that is to the right of x in the 
    same array.

    You are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2.

    For each 0 <= i < nums1.length, find the index j such that nums1[i] == nums2[j] and determine the next greater element 
    of nums2[j] in nums2. If there is no next greater element, then the answer for this query is -1.

    Return an array ans of length nums1.length such that ans[i] is the next greater element as described above.


    Example 1:

        Input: nums1 = [4, 1, 2],  nums2 = [1, 3, 4, 2],  Output: [-1, 3, -1]

        Explanation: 
        
        The next greater element for each value of nums1 is as follows:
        - 4 is underlined in nums2 = [1,3,4,2]. There is no next greater element, so the answer is -1.
        - 1 is underlined in nums2 = [1,3,4,2]. The next greater element is 3.
        - 2 is underlined in nums2 = [1,3,4,2]. There is no next greater element, so the answer is -1.

    Example 2:

        Input: nums1 = [2, 4], nums2 = [1, 2, 3, 4],  Output: [3, -1]

        Explanation: The next greater element for each value of nums1 is as follows:
        - 2 is underlined in nums2 = [1,2,3,4]. The next greater element is 3.
        - 4 is underlined in nums2 = [1,2,3,4]. There is no next greater element, so the answer is -1.
*/

/*
    📌 Why Each Comment Matters

    1. nextGEMap = {}

        > Helps you store results to avoid redundant calculation — vital in reducing time complexity.

    2. stack = []

        > Used to keep track of decreasing elements from right to left to find the next greater efficiently.

    3. stack.pop() inside while

        > Ensures we remove all smaller elements which cannot be "next greater" for the current number.

    4. if (stack.length === 0)

        > If all elements are smaller, there's no next greater → assign -1.

    5. nums1.map(...)

        > Final step: convert from nums2 answers to nums1 order, as required by the problem.
*/

/*
    Approach:

    - Initialize an empty map to store each element’s next greater in nums2

    - Use a stack to process nums2 from right to left.

    - For each element:
        - Pop smaller elements from the stack (they can't be NGE).
        - If stack has a greater element, that’s the NGE.
        - If not, NGE is -1.
        - Push current element onto the stack.

    - Build the answer by mapping elements from nums1 using the precomputed values from the map.

    - Return the result array.
*/

/*
    🔍 Dry Run Details
        
        Inputs: nums1 = [4, 1, 2],  nums2 = [1, 3, 4, 2]


    🔁 Step 1: Initialize

        tack = []
        nextGEMap = {}

        Push last element of nums2:

            stack = [2]
            nextGEMap = { 2: -1 }

    
    🔁 Step 2: Loop from right to left over nums2

        i = 2 → nums2[2] = 4

            Stack top: 2 ≤ 4 → pop 2
            Stack is empty → nextGEMap[4] = -1
            Push 4 → stack = [4]
            Map: { 2: -1, 4: -1 }


        i = 1 → nums2[1] = 3

            Stack top: 4 > 3 → stop popping
            nextGEMap[3] = 4
            Push 3 → stack = [4, 3]
            Map: { 2: -1, 4: -1, 3: 4 } 


        i = 0 → nums2[0] = 1

            Stack top: 3 > 1 → stop popping
            nextGEMap[1] = 3
            Push 1 → stack = [4, 3, 1]
            Map: { 2: -1, 4: -1, 3: 4, 1: 3 }

 
    🔁 Step 3: Map nums1 = [4, 1, 2] using nextGEMap

        |  nums1[i] |  nextGEMap[x] |
        |-----------|---------------|
        | 4         | -1            |
        | 1         | 3             |
        | 2         | -1            |

        ✅ Final Output: [-1, 3, -1]


    📦 Final Values:

        nextGEMap = { 2: -1, 4: -1, 3: 4, 1: 3 }
        Output: [-1, 3, -1]
*/


const nextGreaterElement = (nums1, nums2) => {
    let nextGEMap = {};   /* Stores next greater element for each number in nums2 */
    let stack = [];       /* Stack to help find next greater elements */
    let n = nums2.length;

    /* The last element in nums2 has no next greater to its right */
    stack.push(nums2[n - 1]);
    nextGEMap[nums2[n - 1]] = -1;

    /* Traverse nums2 from second last to first */
    for (let i = n - 2; i >= 0; i--) {
        /* Pop elements that are smaller or equal to current */
        while (stack.length && stack[stack.length - 1] <= nums2[i]) {
            stack.pop();
        }

        /* If stack is empty, no greater element to the right */
        if (stack.length === 0) {
            nextGEMap[nums2[i]] = -1;
        } else {
            nextGEMap[nums2[i]] = stack[stack.length - 1];
        }

        /* Push current element onto stack */
        stack.push(nums2[i]);
    }

    /* For each element in nums1, return its next greater element from the map */
    return nums1.map(x => nextGEMap[x]);
};
console.log(nextGreaterElement([2, 4], [1, 2, 3, 4]));    // Output: [ 3, -1 ]
console.log(nextGreaterElement([4, 1, 2], [1, 3, 4, 2])); // Output: [-1, 3, -1]

/*

    🔁 Time Complexity: O(n + m), Where: n = nums2.length, m = nums1.length

        Breakdown:

        1. Processing nums2:

            We loop through it once → O(n)
            Each element is pushed and popped at most once → O(n) total for stack operations

        2. Building result from nums1:

            We loop through nums1 → O(m)

        ✅ So, overall: Time: O(n + m)


    💾 Space Complexity: O(n)

        Breakdown:

        Map nextGEMap → stores one entry for each element in nums2 → O(n)
        Stack → at most n elements at any time → O(n)
*/