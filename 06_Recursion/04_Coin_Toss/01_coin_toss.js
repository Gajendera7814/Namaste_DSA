/*
    Coin Toss
    <-------->

    n = 2, Output: HH, HT, TH, TT

    n = 3, Output: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT

    n = 4 total posible case is 2^4 = 16

*/

/*<------------------------------------------------ Iterative Approach ----------------------------------------------->*/

/*
    n = 3, 2³ = 8 (Possible case) = HHH, HHT, HTH, HTT, THH, THT, TTH, TTT

    Fistly convert in to decimal numbers - 0 denotes head (H) and 1 denotes tail (T)

    Decimal        Binary
    0 -----------> 0 0 0 -----------> HHH
    1 -----------> 0 0 1 -----------> HHT
    2 -----------> 0 1 0 -----------> HTH
    3 -----------> 0 1 1 -----------> HTT
    4 -----------> 1 0 0 -----------> THH
    5 -----------> 1 0 1 -----------> THT
    6 -----------> 1 1 0 -----------> TTH
    7 -----------> 1 1 1 -----------> TTT
*/

const coinToss = (n) => {
    const results = [];
    const totalOutcomes = 2 ** n;

    for (let i = 0; i < totalOutcomes; i++) {
        const binary = i.toString(2).padStart(n, '0');
        const outcome = binary.split('').map(bit => (bit === '0' ? 'H' : 'T')).join('');
        results.push(outcome);
    }

    return results;
};

console.log(coinToss(3)); // Output: [ 'HHH', 'HHT', 'HTH', 'HTT', 'THH', 'THT', 'TTH', 'TTT' ]

/*
    Time Complexity: O(2ⁿ ⋅ n)
    Space Complexity: O(2ⁿ ⋅ n)
*/



/*<--------------------------------------------------- By Recursively ------------------------------------------------>*/

const CoinToss = (n, ans = "") => {
    if (n === 0) {
        console.log(ans);
        return;
    }

    /* Recursive cases: append "H" or "T" and decrement the number of tosses */
    CoinToss(n - 1, ans + "H");
    CoinToss(n - 1, ans + "T");
};
CoinToss(2); // Output: "HH", "HT", "TH", "TT"
CoinToss(3); // Output: "HHH", "HHT", "HTH", "HTT", "THH", "THT", "TTH", "TTT"


/*<------------------------------------------------- Store inside array ---------------------------------------------->*/

const CoinToss2 = (n, ans = "", results = []) => {
    if (n === 0) {
        results.push(ans);
        return;
    }

    CoinToss2(n - 1, ans + "H", results);
    CoinToss2(n - 1, ans + "T", results);

    return results;
};
console.log(CoinToss2(2)); // Output: ["HH", "HT", "TH", "TT"]
console.log(CoinToss2(3)); // Output: ["HHH", "HHT", "HTH", "HTT", "THH", "THT", "TTH", "TTT"]


/*
    ⏱ Time Complexity: O(2ⁿ)

        - At each level, the function branches into 2 calls (H and T).
        - The recursion tree has 2ⁿ leaves → total calls = 2ⁿ⁺¹ - 1 ≈ O(2ⁿ).

        👉 Time = O(2ⁿ)

    🧠 Space Complexity: O(2ⁿ × n)

        - There are 2ⁿ strings stored in the result array.
        - Each string has length n (e.g., "HTH" for n = 3).

        👉 Space = O(2ⁿ × n)
*/