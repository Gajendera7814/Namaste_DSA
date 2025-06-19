/*
    Rearrange Array Elements by Sign    Leetcode Problem - 2149
    <------------------------------->   <--------------------->

    You are given a 0-indexed integer array nums of even length consisting of an equal number of positive and negative integers.

    You should return the array of nums such that the the array follows the given conditions:

        1. Every consecutive pair of integers have opposite signs.
        2. For all integers with the same sign, the order in which they were present in nums is preserved.
        3. The rearranged array begins with a positive integer.
    
    Return the modified array after rearranging the elements to satisfy the aforementioned conditions.


    Example 1:

        Input: nums = [3, 1, -2, -5, 2, -4],  Output: [3, -2, 1, -5, 2, -4]
        
        Explanation: The positive integers in nums are [3, 1, 2]. The negative integers are [-2, -5, -4].
        The only possible way to rearrange them such that they satisfy all conditions is [3, -2, 1, -5, 2, -4].
        Other ways such as [1, -2, 2, -5, 3, -4], [3, 1, 2, -2, -5, -4], [-2, 3, -5, 1, -4, 2] are incorrect because they
        do not satisfy one or more conditions.  
    
    Example 2:

        Input: nums = [-1, 1],  Output: [1, -1]
        
        Explanation: 1 is the only positive integer and -1 the only negative integer in nums. So nums is rearranged to [1, -1].
*/

/*
    💡 How This Works:
    
    1. Loop through the array.
    2. At even indices, expect a positive.
    3. At odd indices, expect a negative.
    4. If not as expected:
        - Find the next opposite sign element and swap.
        - Continue.
*/

/*
    if ((i % 2 === 0 && arr[i] < 0) || (i % 2 === 1 && arr[i] >= 0)) {
    
    Breakdown of the Logic:

    i % 2 === 0 → We're at an even index → We expect a positive number here.
    arr[i] < 0 → There's a negative number at an even index → ❌ Not correct.

    
    i % 2 === 1 → We're at an odd index → We expect a negative number here.
    arr[i] >= 0 → There's a positive number at an odd index → ❌ Not correct.

    ✅ So the condition: (i % 2 === 0 && arr[i] < 0) || (i % 2 === 1 && arr[i] >= 0)


    > “If this index should hold a positive (even index) but has a negative, OR should hold a negative (odd index) but has 
      a positive — then it's in the wrong place.”


    let j = i + 1;
    
    ✅ Why: Starts a second pointer j from the next index, to look ahead for a number with the correct sign to swap.


    while (j < n) { }

    ✅ Why:

        - Searches forward until it either finds a valid opposite-sign element or reaches the end.


    if ((i % 2 === 0 && arr[j] >= 0) || (i % 2 === 1 && arr[j] < 0)) {
    
    ✅ Why:

        - Checks if arr[j] has the desired sign for the current i:
        - Even i → looking for positive at j.
        - Odd i → looking for negative at j.


    [arr[i], arr[j]] = [arr[j], arr[i]];
    
    ✅ Why:

        - Swaps the out-of-place element at i with the correct one found at j.
*/


/*
    🔄 Step-by-step Dry Run:

        Initial Array: [1, 2, 3, -4, -1, 4]

    Step 1: 
        
        let n = arr.length; --> n = 6

    Step 2:

        for (let i = 0; i < n; i++) {

        i = 0:

            i % 2 === 0 → ✅ true (even index)
            arr[i] = 1 → 1 < 0 ❌ false
            Full condition: (true && false) || (...) → ❌ false
            
            ✅ So, nothing happens. 1 is a positive at even index → correct.


        i = 1:

            i % 2 === 1 → ✅ true (odd index)
            arr[i] = 2 → 2 >= 0 ✅ true
            Full condition: (false && ...) || (true && true) → ✅ true

            🔔 This value is wrong — we expected a negative number at index 1, but it's positive.

            So we go inside the if.

                let j = i + 1; ---> j = 2

                Inner while loop starts:

                while (j < 6)

                    j = 2 → arr[2] = 3

                        Check: we want negative for odd i = 1, so we need arr[j] < 0

                        i % 2 === 1 → ✅
                        arr[j] = 3 → 3 < 0 ❌

                        ❌ Skip this, increment j

                    
                    j = 3 → arr[3] = -4

                        i % 2 === 1 → ✅
                        arr[3] = -4 → -4 < 0 ✅

                        ✅ This is the element we want!
                        We swap: arr[1] and arr[3]

                        [arr[1], arr[3]] = [arr[3], arr[1]]; // arr becomes:

                        [1, -4, 3, 2, -1, 4]


        Then break the inner loop.

    
    Step 3: i = 2

        i % 2 === 0 → ✅ even
        arr[2] = 3 → 3 < 0 ❌

        Condition fails → nothing happens.


    Step 4: i = 3

        i % 2 === 1 → ✅
        arr[3] = 2 → 2 >= 0 ✅

        🔔 This is wrong → positive at odd index → go inside.

        let j = 4;

            j = 4 → arr[4] = -1

            i % 2 === 1 ✅
            arr[4] < 0 ✅

            ✅ Match found → swap arr[3] and arr[4]

            [arr[3], arr[4]] = [arr[4], arr[3]];

            [1, -4, 3, -1, 2, 4]

            break


    Step 5: i = 4

        i % 2 === 0 ✅
        arr[4] = 2 → 2 < 0 ❌

        Correct sign at even index → skip.

    
    Step 6: i = 5

        i % 2 === 1 ✅
        arr[5] = 4 → 4 >= 0 ✅

        🔔 Wrong sign → we need negative.

        let j = 6; --> outside bounds


    while (j < n) → false → loop ends → nothing found → skip


    🔚 Final Array: [1, -4, 3, -1, 2, 4]
*/

const findAlternatePositiveNegative = (arr) => {
    let n = arr.length;

    for (let i = 0; i < n; i++) {
        /* Check for mismatch */
        if ((i % 2 === 0 && arr[i] < 0) || (i % 2 === 1 && arr[i] >= 0)) {
            /* Find the next element with the required sign */
            let j = i + 1;
            while (j < n) {
                if ((i % 2 === 0 && arr[j] >= 0) || (i % 2 === 1 && arr[j] < 0)) {
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                    break;
                }
                j++;
            }
        }
    }

    return arr;
};
console.log(findAlternatePositiveNegative([1, 2, 3, -4, -1, 4])); // Output: [1, -4, 2, -1, 3, 4]


/*
    🔸 Time Complexity: Worst case: O(n²), Best case: O(n)
    🔸 Space Complexity: O(1)
*/