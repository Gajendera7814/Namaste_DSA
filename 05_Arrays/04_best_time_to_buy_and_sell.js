/*
    Best Time to Buy and Sell Stock    Leetcode Problem - 121
    <------------------------------>   <--------------------->

    You are given an array prices where prices[i] is the price of a given stock on the ith day.

    You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future 
    to sell that stock.

    Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.


    Example 1:

        Input: prices = [7, 1, 5, 3, 6, 4],  Output: 5

        prices ---> 7 1 5 3 6 4
        days -----> 1 2 3 4 5 6

        Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
        Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
    
    Example 2:

        Input: prices = [7, 6, 4, 3, 1],  Output: 0

        Explanation: In this case, no transactions are done and the max profit = 0.
*/

/*<---------------------------------- Brute Force Approach ---------------------------------->*/

const maxProfitUsingBruteForce = (prices) => {
    let maxProfit = 0;
    
    for (let i = 0; i < prices.length; i++) {
        for (let j = i + 1; j < prices.length; j++) {
            let profit = prices[j] - prices[i];
            maxProfit = Math.max(maxProfit, profit);
        }
    }

    return maxProfit;
};
console.log(maxProfitUsingBruteForce([7, 1, 5, 3, 6, 4]));

/*
    🔸 Time Complexity = O(n²), nested loop: - 1. Outer loop runs n times 2. Inner loop runs n - i - 1 times --> n = 6 ⇒ ~15 comparisons.
    🔸 Space Complexity = O(1), No extra space proportional to input size.
*/


/*<---------------------------------- Optimal Approach ---------------------------------->*/

/*
    Approach :- Step-by-Step Explanation

        1. Initialize minPrice to Infinity  
            - This ensures any stock price encountered is initially lower than minPrice.

        2. Initialize maxProfit to 0  
            - This stores the maximum profit found so far.

        3. Iterate through the array (prices)  
            - If the current price (prices[i]) is lower than minPrice, update minPrice.  
            - Else, compute the profit (prices[i] - minPrice) and update maxProfit if this profit is higher.

        4. Return maxProfit, which stores the highest possible profit.


    Example 1: [7, 6, 4, 3, 1]

        |    Day (i)  |     Price (prices[i])   |    minPrice (Lowest Seen)    |    Profit (prices[i] - minPrice)    |     maxProfit (Max Profit)    |
        |-------------|-------------------------|------------------------------|-------------------------------------|-------------------------------|
        |     0       |     7                   |     7                        |     -                               |     0                         |
        |     1       |     6                   |     6                        |     -                               |     0                         |
        |     2       |     4                   |     4                        |     -                               |     0                         |
        |     3       |     3                   |     3                        |     -                               |     0                         |
        |     4       |     1                   |     1                        |     -                               |     0                         |

        Final Output: 0 (No profit is possible)


    Example 2: [7, 1, 5, 3, 6, 4]

        |   Day (i)  |    Price (prices[i])   |    minPrice (Lowest Seen)   |   Profit (prices[i] - minPrice) | maxProfit (Max Profit) |
        |------------|------------------------|-----------------------------|---------------------------------|------------------------|
        |    0       |    7                   |    7                        |    -                            |    0                   |
        |    1       |    1                   |    1                        |    -                            |    0                   |
        |    2       |    5                   |    1                        |    4 (5 - 1)                    |    4                   |
        |    3       |    3                   |    1                        |    2 (3 - 1)                    |    4                   |
        |    4       |    6                   |    1                        |    5 (6 - 1)                    |    5                   |
        |    5       |    4                   |    1                        |    3 (4 - 1)                    |    5                   |

        Final Output: 5 (Buy at 1, sell at 6)
*/

const maxProfitOptimalWay = (prices) => {
    let minPrice = Infinity;
    let maxProfit = 0;
    
    for (let i = 0; i < prices.length; i++) {
        /* Update minPrice if we find a lower price */
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        } else {
            /* Calculate profit if we sell at the current price */
            const profit = prices[i] - minPrice;
            maxProfit = Math.max(maxProfit, profit);
        }
    };
    return maxProfit;
};
console.log(maxProfitOptimalWay([7, 6, 4, 3, 1]));   // Output: 0
console.log(maxProfitOptimalWay([7, 1, 5, 3, 6, 4])); // Output: 5

/*
    Time complexity: O(n)

        - Single pass O(n).

    Space Complexity: O(1)

        - Tracks only two values (minPrice and maxProfit).

*/



/*<-------------------------------------------------------------------------------------------------------->

    🧠 How to Think About the Problem -
    
    - Goal: Buy low, sell high once to get max profit.

    - Instead of checking every pair (brute-force):

        - Keep track of the minimum price seen so far
        - At each step, compute profit: currentPrice - minPrice

    Update maxProfit if profit is higher.
*/

/*
    🪜 Dry Run: Input: [7, 1, 5, 3, 6, 4]

        minPrice = 7, maxProfit = 0

        | i | prices[i] | minPrice |  prices[i] - minPrice | maxProfit (updated?) |
        |---|-----------|----------|-----------------------| -------------------- |
        | 1 | 1         | 1        | -                     | No, new minPrice = 1 |
        | 2 | 5         | 1        | 4                     | ✅ maxProfit = 4     |
        | 3 | 3         | 1        | 2                     | No                   |
        | 4 | 6         | 1        | 5                     | ✅ maxProfit = 5     |
        | 5 | 4         | 1        | 3                     | No                   |

    🔚 Final Output: 5
*/

const maxProfit = (prices) => {
    let minPrice = prices[0];
    let maxProfit = 0;

    for (let i = 1; i < prices.length; i++) {
        if ((prices[i] - minPrice) > maxProfit) {
            maxProfit = prices[i] - minPrice;
        }

        if (prices[i] < minPrice) {
            minPrice = prices[i];
        }
    }

    return maxProfit;
};
console.log(maxProfit([7, 6, 4, 3, 1]));
console.log(maxProfit([7, 1, 5, 3, 6, 4]));


/*
    🔸 Time Complexity = O(n), Single loop through prices.
    🔸 Space Complexity = O(1), Only minPrice, maxProfit used
*/