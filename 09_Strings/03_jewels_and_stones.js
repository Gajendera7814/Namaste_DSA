/*
    Jewels and Stones    Leetcode Problem - 771
    <---------------->   <-------------------->

    You're given strings jewels representing the types of stones that are jewels, and stones representing the stones you have. 
    Each character in stones is a type of stone you have. You want to know how many of the stones you have are also jewels.

    Letters are case sensitive, so "a" is considered a different type of stone from "A".

    Example 1:

        Input: jewels = "aA", stones = "aAAbbbb"
        Output: 3

    Example 2:

        Input: jewels = "z", stones = "ZZ"
        Output: 0
*/

/*<-------------------------------------------- Using Built-In Methods -------------------------------------------->*/

/*
    📘 Input: jewels = "aA",  stones = "aAAbbbb"


    📊 Dry Run Table

    | Step |  i  | stones[i] | jewels.includes(stones[i]) |  count |
    |------|-----|-----------|----------------------------|--------|
    | 1    | 0   | 'a'       | ✅ 'a' is in "aA"         | 1       |
    | 2    | 1   | 'A'       | ✅ 'A' is in "aA"         | 2       |
    | 3    | 2   | 'A'       | ✅ 'A' is in "aA"         | 3       |
    | 4    | 3   | 'b'       | ❌ 'b' not in "aA"        | 3       |
    | 5    | 4   | 'b'       | ❌                        | 3       |
    | 6    | 5   | 'b'       | ❌                        | 3       |
    | 7    | 6   | 'b'       | ❌                        | 3       |

    ✅ Final Output: count = 3
*/

const numJewelsInStones = (jewels, stones) => {
    let count = 0;

    for (let i = 0; i < stones.length; i++) {
        if (jewels.includes(stones[i])) {
            count++;
        }
    }

    return count;
};
console.log(numJewelsInStones("z", "ZZ")); // Output: 0
console.log(numJewelsInStones("aA", "aAAbbbb")); // Output: 3

/*
    ⏱️ Time Complexity: O(n × m),  Where: n = number of stones, m = number of jewels

        - Outer loop runs for each character in stones → O(n), where n = stones.length.
        - .includes() is called on the jewels string for each character → worst-case O(m), where m = jewels.length.

        ➡️ For each of n stone characters, we do up to m comparisons.


    💾 Space Complexity: O(1)

        - No extra data structures (only count variable)
        - .includes() doesn't create any new storage
        - jewels and stones are read-only inputs
*/





/*<---------------------------------------- Without Using Built-In Methods ---------------------------------------->*/

/*
    📘 Input: jewels = "aA",  stones = "aAAbbbb"


    🧾 Dry Run Table

    |  i (stone index)  | stones[i] |  j Iteration  | jewels[j] Check       |  Match? | Action         |  count  |
    |-------------------|-----------|---------------|-----------------------|---------|----------------|---------|
    | 0                 | 'a'       | 0             | 'a' === 'a'           | ✅      | count++, break | 1       |
    | 1                 | 'A'       | 0             | 'a' === 'A'           | ❌      |                |         |
    |                   |           | 1             | 'A' === 'A'           | ✅      | count++, break | 2       |
    | 2                 | 'A'       | 0             | 'a' === 'A'           | ❌      |                |         |
    |                   |           | 1             | 'A' === 'A'           | ✅      | count++, break | 3       |
    | 3                 | 'b'       | 0             | 'a' === 'b'           | ❌      |                |         |
    |                   |           | 1             | 'A' === 'b'           | ❌      |                |         |
    | 4                 | 'b'       | 0, 1          | Both not equal to 'b' | ❌      | continue       | 3       |
    | 5                 | 'b'       | 0, 1          | ❌                    | ❌      |                | 3       |
    | 6                 | 'b'       | 0, 1          | ❌                    | ❌      |                | 3       |

    ✅ Final Output: count = 3
*/

/*
    ✅ Approach Explain:

    - The function compares each stone to each jewel.
    - If a match is found, count++ and the inner loop breaks to avoid duplicate counting.
    - The function returns the total number of jewels found in stones.

*/

const numJewelsInStone = (jewels, stones) => {
    let count = 0;

    for (let i = 0; i < stones.length; i++) {
        for (let j = 0; j < jewels.length; j++) {
            if (jewels[j] === stones[i]) {
                count++;
                break;
            }
        }
    }

    return count;
};
console.log(numJewelsInStone("aA", "aAAbbbb"));  // Output: 3

/*
    ⏱️ Time Complexity: O(n × m)

        - The outer loop runs n times (once per stone).
        - The inner loop (for each stone) runs up to m times (worst case: no match found, so all jewels are checked).
        - The break can reduce actual time, but we consider worst-case for Big-O.

    💾 Space Complexity: O(1)

        - No additional data structures are used.
        - Only integer variables like count, i, and j.
*/





/*<---------------------------------------- Using Hash Set Lookup Approach ---------------------------------------->*/

/*
    🧪 Dry Run (Input: "aA", "aAAbbbb")

    1. jewels = "aA"

        Convert to Set: jSet = { 'a', 'A' }

    2. stones = "aAAbbbb"

        Loop through each character:

        'a' → in jSet → count = 1
        'A' → in jSet → count = 2
        'A' → in jSet → count = 3
        'b' → not in jSet → count remains 3
        'b' → ...
        'b' → ...
        'b' → ... (no change in count)

    ✅ Final result: 3
*/

const findJewelsInStones = (jewels, stones) => {
    let jSet = new Set();

    for (let i = 0; i < jewels.length; i++) {
        jSet.add(jewels[i]);
    }

    let count = 0;

    for (let j = 0; j < stones.length; j++) {
        if (jSet.has(stones[j])) {
            count++;
        }
    }

    return count;
};

console.log(findJewelsInStones("aA", "aAAbbbb")); // Output: 3


/*
    ⏱️ Time Complexity: O(J + S)

        Let: J = jewels.length, S = stones.length

        🔹 Step-by-step:

        1. for (let i = 0; i < jewels.length; i++) → O(J)

            - Inserts each jewel character into the Set.

        2. for (let j = 0; j < stones.length; j++) → O(S)

            - For each stone, checks if it's in the Set (O(1) per lookup).


    🧠 Space Complexity: O(J)

        🔹 Step-by-step:

        1. Set stores each unique jewel character → O(J) space.
        2. Other variables like count and loop indices use constant space → O(1).
*/