/*
    Trapping Rain Water     Leetcode Problem - 42
    <------------------>    <-------------------->

    Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water
    it can trap after raining.

    Example 1:

        Input: height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],  Output: 6

        Explanation: The above elevation map (black section) is represented by array [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1].
        In this case, 6 units of rain water (blue section) are being trapped.


    Example 2:

        Input: height = [4, 2, 0, 3, 2, 5],  Output: 9
*/

const trap = (height) => {
    let n = height.length;

    let maxBarInLeft = [];
    maxBarInLeft[0] = height[0];

    for (let i = 1; i < n; i++) {
        maxBarInLeft[i] = Math.max(maxBarInLeft[i - 1], height[i]);
    }

    let maxBarInRight = [];
    maxBarInRight[n - 1] = height[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        maxBarInRight[i] = Math.max(maxBarInRight[i + 1], height[i]);
    }

    let ans = 0;
    for (let i = 0; i < n; i++) {
        let waterTrapped = (Math.min(maxBarInLeft[i], maxBarInRight[i]) - height[i]);
        ans = ans + (waterTrapped < 0 ? 0 : waterTrapped);
    }

    return ans;
};
console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // Output: 6




/*<--------------------------------------------- Optimize this code --------------------------------------------->*/

/*
    Approach :-

    1. Create two arrays
    
        maxL[i]: Max height to the left of index i (including i).
        maxR[i]: Max height to the right of index i (including i).

    2. Pre-fill maxL and maxR:

        - Traverse from left to right for maxL.
        - Traverse from right to left for maxR.
    
    3. Calculate water trapped at each index i as:
        
        min(maxL[i], maxR[i]) - height[i]

    4. Sum it up to get the final answer.
*/


/*
    🧠 Input: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]

    🔁 Step 1: Compute maxBarInLeft

        Traverse left to right:

        | i  |  height[i]  |  maxBarInLeft[i] = max(maxBarInLeft[i - 1], height[i]) |
        |----|-------------|--------------------------------------------------------|
        | 0  |      0      |                    0                                   |
        | 1  |      1      |                    max(0,1) = 1                        |
        | 2  |      0      |                    max(1,0) = 1                        |
        | 3  |      2      |                    max(1,2) = 2                        |
        | 4  |      1      |                    max(2,1) = 2                        |
        | 5  |      0      |                    max(2,0) = 2                        |
        | 6  |      1      |                    max(2,1) = 2                        |
        | 7  |      3      |                    max(2,3) = 3                        |
        | 8  |      2      |                    max(3,2) = 3                        |
        | 9  |      1      |                    max(3,1) = 3                        |
        | 10 |      2      |                    max(3,2) = 3                        |
        | 11 |      1      |                    max(3,1) = 3                        |

        👉 Result: maxBarInLeft = [0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3]


    🔁 Step 2: Compute maxBarInRight

        Traverse right to left:

        | i  | height[n - 1 - i] | maxBarInRight[n - 1 - i] = max(maxBarInRight[n - i], height[n - 1 - i]) |
        |----|-------------------|-------------------------------------------------------------------------|
        | 1  |      2            |                          max(1,2) = 2                                   |
        | 2  |      1            |                          max(2,1) = 2                                   |
        | 3  |      2            |                          max(2,2) = 2                                   |
        | 4  |      3            |                          max(2,3) = 3                                   |
        | 5  |      1            |                          max(3,1) = 3                                   |
        | 6  |      0            |                          max(3,0) = 3                                   |
        | 7  |      1            |                          max(3,1) = 3                                   |
        | 8  |      2            |                          max(3,2) = 3                                   |
        | 9  |      0            |                          max(3,0) = 3                                   |
        | 10 |      1            |                          max(3,1) = 3                                   |
        | 11 |      0            |                          max(3,0) = 3                                   |

        👉 Final: maxBarInRight = [3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 1]


    🔁 Step 3: Calculate water trapped at each index

        | i  |  height[i]  | min(left, right) |  water = min - height[i] |
        |----|-------------|------------------|--------------------------|
        | 0  |      0      | min(0,3) = 0     |             0            |
        | 1  |      1      | min(1,3) = 1     |             0            |
        | 2  |      0      | min(1,3) = 1     |             1            |
        | 3  |      2      | min(2,3) = 2     |             0            |
        | 4  |      1      | min(2,3) = 2     |             1            |
        | 5  |      0      | min(2,3) = 2     |             2            |
        | 6  |      1      | min(2,3) = 2     |             1            |
        | 7  |      3      | min(3,3) = 3     |             0            |
        | 8  |      2      | min(3,2) = 2     |             0            |
        | 9  |      1      | min(3,2) = 2     |             1            |
        | 10 |      2      | min(3,2) = 2     |             0            |
        | 11 |      1      | min(3,1) = 1     |             0            |

        👉 Sum of trapped water: 1 + 1 + 2 + 1 + 1 = 6

    ✅ Final Output: 6
*/


const trappingRainWater = (height) => {
    let n = height.length;

    /* Arrays to store the maximum height to the left and right of each bar */
    let maxBarInLeft = [];
    maxBarInLeft[0] = height[0];

    let maxBarInRight = [];
    maxBarInRight[n - 1] = height[n - 1];

    /* Fill left and right max height arrays */
    for (let i = 1; i < n; i++) {
        maxBarInLeft[i] = Math.max(maxBarInLeft[i - 1], height[i]);  /* Max to the left */
        maxBarInRight[n - 1 - i] = Math.max(maxBarInRight[n - i], height[n - 1 - i]);  /* Max to the right */
    }

    let ans = 0;
    for (let i = 0; i < n; i++) {
        /* Water trapped at current index is bounded by min(left max, right max) - current height */
        let waterTrapped = Math.min(maxBarInLeft[i], maxBarInRight[i]) - height[i];
        ans += Math.max(waterTrapped, 0); /* Ignore negative values */
    }

    return ans;
};
console.log(trappingRainWater([4, 2, 0, 3, 2, 5])); // Output: 9
console.log(trappingRainWater([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])); // Output: 6


/*
    ⏱️ Time Complexity: O(n)

        Breakdown:

        1. let n = height.length; 👉 O(1)

        2. Filling maxBarInLeft:

            for (let i = 1; i < n; i++) {
                maxBarInLeft[i] = Math.max(maxBarInLeft[i - 1], height[i]);
            }
        
            👉 This loop runs n-1 times → O(n)

            
        3. Filling maxBarInRight:

            for (let i = 1; i < n; i++) {
                maxBarInRight[n - 1 - i] = Math.max(maxBarInRight[n - i], height[n - 1 - i]);
            }
        
            👉 Also runs n-1 times → O(n)


        4. Calculating total trapped water:

            for (let i = 0; i < n; i++) {
                let waterTrapped = Math.min(maxBarInLeft[i], maxBarInRight[i]) - height[i];
                ans += Math.max(waterTrapped, 0);
            }

            👉 Runs n times → O(n)

        📌 Total Time Complexity: O(1) + O(n) + O(n) + O(n) ~ O(n)

    
    🧠 Space Complexity: O(n)

        Reason:

        maxBarInLeft → size n → O(n)
        maxBarInRight → size n → O(n)
        Other variables (ans, loop counters) → constant space → O(1)

        📌 Total Space Complexity: O(n)
*/