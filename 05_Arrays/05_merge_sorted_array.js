/*
    Merge Sorted Array   Leetcode Problem - 88
    <---------------->   <-------------------->

    You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing 
    the number of elements in nums1 and nums2 respectively.

    Merge nums1 and nums2 into a single array sorted in non-decreasing order.

    The final sorted array should not be returned by the function, but instead be stored inside the array nums1. 
    To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged, 
    and the last n elements are set to 0 and should be ignored. nums2 has a length of n.


    Example 1:

        Input: nums1 = [1, 2, 3, 0, 0, 0],  m = 3,  nums2 = [2, 5, 6],  n = 3
        Output: [1, 2, 2, 3, 5, 6]

        Explanation: The arrays we are merging are [1, 2, 3] and [2, 5, 6].
        The result of the merge is [1, 2, 2, 3, 5, 6] with the underlined elements coming from nums1.
    
    Example 2:

        Input: nums1 = [1], m = 1, nums2 = [], n = 0
        Output: [1]

        Explanation: The arrays we are merging are [1] and [].
        The result of the merge is [1].
    
    Example 3:

        Input: nums1 = [0], m = 0, nums2 = [1], n = 1
        Output: [1]

        Explanation: The arrays we are merging are [] and [1].
        The result of the merge is [1].

        Note that because m = 0, there are no elements in nums1. The 0 is only there to ensure the merge result can fit in nums1.
*/


/*<------------------------------------- Brute Force Approach ------------------------------------->*/

/*
    ✅ Problem Understanding:

        - nums1 has extra space at the end to hold all elements of nums2.
        - m = number of actual elements in nums1.
        - n = number of elements in nums2.

    Goal: Merge both arrays into nums1 in sorted order.


    🛠 Brute-Force Strategy:

        1. Copy elements of nums2 into the extra space in nums1.

        2. Now manually sort the combined array.
*/

const mergeArray = (nums1, m, nums2, n) => {
    /* Step 1: Copy nums2 elements into nums1 starting from index m */
    for (let i = 0; i < n; i++) {
        nums1[m + i] = nums2[i];
    }

    /* Step 2: Use a simple bubble sort to sort the merged array */
    let total = m + n;

    for (let i = 0; i < total - 1; i++) {
        for (let j = 0; j < total - 1 - i; j++) {
            if (nums1[j] > nums1[j + 1]) {
                [nums1[j], nums1[j + 1]] = [nums1[j + 1], nums1[j]]
            }
        }
    }

    return nums1;
};

console.log(mergeArray([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));


/*

    ⏱ Time Complexity

        1. Copy Step:

            - O(n) for inserting elements from nums2 into nums1.

        2. Bubble Sort Step:

            - Bubble sort runs in O((m + n)²) in the worst case.

        ➡️ Overall Time Complexity: O((m + n)²)


    💾 Space Complexity

        - All operations are done in-place using the given array nums1.
        - No extra array or object is created.

        ➡️ Space Complexity: O(1)
*/






/*<------------------------------------- Using Two Pointer Approach ------------------------------------->*/

/*

    ✅ Problem: You’re given:

        - nums1 of size m + n, where first m elements are valid, and the rest are 0 placeholders.
        - nums2 with n valid sorted elements.

        You need to merge both arrays in sorted order into nums1 in-place.


    🧠 How to Think & Approach (Two Pointers)

        1. Create a copy of the first m elements from nums1 (because you're going to overwrite it).

        2. Use two pointers:

            - P1 for traversing nums1Copy
            - P2 for traversing nums2

        3. Traverse nums1 index by index from 0 to m + n - 1.

        4. At each step:

            - Compare the current value from both pointers.
            - Place the smaller one into nums1[i].

        5. Continue until all values are placed.

    
    🔍 Dry Run: 
        
        Input: nums1 = [1, 2, 3, 0, 0, 0],  m = 3,  nums2 = [2, 5, 6],  n = 3
    
        nums1Copy = [1, 2, 3],  P1 = 0,  P2 = 0

        Loop from i = 0 to i < 6:

        | i | nums1Copy[P1]  | nums2[P2]  | Comparison | nums1[i]  | P1 | P2 |
        |---|----------------|------------|------------|-----------|----|----|
        | 0 | 1              | 2          | 1 < 2      | 1         | 1  | 0  |
        | 1 | 2              | 2          | 2 = 2      | 2         | 1  | 1  |
        | 2 | 2              | 5          | 2 < 5      | 2         | 2  | 1  |
        | 3 | 3              | 5          | 3 < 5      | 3         | 3  | 1  |
        | 4 | undefined      | 5          | P1 >= m    | 5         | 3  | 2  |
        | 5 | undefined      | 6          | P1 >= m    | 6         | 3  | 3  |

  
        | Step | i | P1 | P2 | nums1Copy[P1] | nums2[P2] | Condition (P2 >= n || (P1 < m && nums1Copy[P1] < nums2[P2]))  | Action                        | nums1               |
        |------|---|----|----|---------------|-----------|---------------------------------------------------------------|-------------------------------|---------------------|
        | 1    | 0 | 0  | 0  | 1             | 2         | false || (true && true) → true                                | nums1[0] = 1 (from nums1Copy) | [1, 2, 3, 0, 0, 0]  |
        | 2    | 1 | 1  | 0  | 2             | 2         | false || (true && false) → false                              | nums1[1] = 2 (from nums2)     | [1, 2, 3, 0, 0, 0]  |
        | 3    | 2 | 1  | 1  | 2             | 5         | false || (true && true) → true                                | nums1[2] = 2 (from nums1Copy) | [1, 2, 2, 0, 0, 0]  |
        | 4    | 3 | 2  | 1  | 3             | 5         | false || (true && true) → true                                | nums1[3] = 3 (from nums1Copy) | [1, 2, 2, 3, 0, 0]  |
        | 5    | 4 | 3  | 1  | undefined     | 5         | false || (false && _) → false                                 | nums1[4] = 5 (from nums2)     | [1, 2, 2, 3, 5, 0]  |
        | 6    | 5 | 3  | 2  | undefined     | 6         | false || (false && _) → false                                 | nums1[5] = 6 (from nums2)     | [1, 2, 2, 3, 5, 6]  |

        Final Output: nums1 = [1, 2, 2, 3, 5, 6]


    ❓ Why this condition:

        if (P2 >= n || (P1 < m && nums1Copy[P1] < nums2[P2]))
    

        This condition ensures:

        1. P2 >= n: All elements of nums2 are merged, only nums1Copy left.
        2. P1 < m && nums1Copy[P1] < nums2[P2]: Current element in nums1Copy is smaller, so we take it.
        3. Else → we take element from nums2.

        It ensures no index out-of-bound error and keeps the merge sorted.
*/

/*
    🧠 Setup:

        nums1 = [1, 2, 3, 0, 0, 0]

        nums1Copy = [1, 2, 3],  nums2 = [2, 5, 6]

        P1 = 0;  --> pointer for nums1Copy
        P2 = 0;  --> pointer for nums2

    📋 Step-by-step Dry Run Table:


    ✅ Final Result: nums1 = [1, 2, 2, 3, 5, 6]
*/

const merge = (nums1, m, nums2, n) => {
    let nums1Copy = nums1.slice(0, m);

    let P1 = 0;
    let P2 = 0;

    for (let i = 0; i < (m + n); i++) {
        if (P2 >= n || (P1 < m && nums1Copy[P1] < nums2[P2])) {
            nums1[i] = nums1Copy[P1];
            P1++;
        } else {
            nums1[i] = nums2[P2];
            P2++;
        }
    }

    return nums1;
};
console.log(merge([1], 1, [], 0));
console.log(merge([0], 0, [1], 1));
console.log(merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));

/*
    🔁 Time Complexity: O(m + n)

        - We loop exactly m + n times once.
        - Each comparison and assignment is O(1).

    💾 Space Complexity: O(m)

        - We make a copy of nums1's first m elements → uses O(m) extra space.
        - If we want to do it truly in-place, we can reverse iterate from the end to avoid using extra space.
*/





/*<------------------------------------- Using Reverse Loop Approach ------------------------------------->*/

/*
    Without using any extra space.
*/

/*
    nums1 = [1, 2, 3, 0, 0, 0]  ---> size m + n,  m = 3
    nums2 = [2, 5, 6],  n = 3

    
    ✅ Idea Behind the Code

        Instead of copying to a new array, we fill nums1 from the end to avoid overwriting existing values in nums1.

        - P1 = m - 1 → points to the last valid element in nums1
        - P2 = n - 1 → points to the last element in nums2
        - i = m + n - 1 → where merged values go in nums1


    🧪 Dry Run with Table

        Initial setup:

        nums1 = [1, 2, 3, 0, 0, 0],  nums2 = [2, 5, 6]
        P1 = 2  ---> nums1[2] = 3
        P2 = 2  ---> nums2[2] = 6
    
        i = 5
    

        | Step | i | P1 | P2 | nums1[P1]  | nums2[P2]  | Condition | Action               | nums1 after    |
        |------|---|----|----|------------|------------|-----------|----------------------|----------------|
        | 1    | 5 | 2  | 2  | 3          | 6          | 3 < 6     | nums1[5] = 6, P2--   | [1,2,3,0,0,6]  |
        | 2    | 4 | 2  | 1  | 3          | 5          | 3 < 5     | nums1[4] = 5, P2--   | [1,2,3,0,5,6]  |
        | 3    | 3 | 2  | 0  | 3          | 2          | 3 > 2     | nums1[3] = 3, P1--   | [1,2,3,3,5,6]  |
        | 4    | 2 | 1  | 0  | 2          | 2          | 2 == 2    | nums1[2] = 2, P2--   | [1,2,2,3,5,6]  |
        | 5    | 1 | 1  | -1 | -          | -          | P2 < 0    | BREAK (merging done) | [1,2,2,3,5,6]  |


    ✅ Final Output: [1, 2, 2, 3, 5, 6]
    

    🧠 Why This Works:

        - We start from the end, because nums1 has enough trailing zeroes (empty space).
        - This ensures we never overwrite unprocessed values from the front of nums1.
        - We always compare the largest unmerged elements and put the biggest one at the end.


    🔍 if (P2 < 0) break;

        - If all nums2 values have been merged, there's nothing more to do. Any remaining elements in nums1 are already in place.
*/

const mergeUsingReverseLoop = (nums1, m, nums2, n) => {
    let P1 = m - 1;
    let P2 = n - 1;

    for (let i = m + n - 1; i >= 0; i--) {
        if (P2 < 0) break;

        if (P1 >= 0 && nums1[P1] > nums2[P2]) {
            nums1[i] = nums1[P1];
            P1--;
        } else {
            nums1[i] = nums2[P2];
            P2--;
        }
    }

    return nums1;
};
console.log(mergeUsingReverseLoop([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));


/*
    🔁 Time Complexity: O(m + n), One loop runs through total m + n elements 

    💾 Space Complexity: O(1), In-place merge, no extra array used (better than slice approach)
*/