/*
    Palindrome Partitioning    Leetcode Problem - 131
    <---------------------->   <-------------------->

    Given a string s, partition s such that every substring of the partition is a palindrome. 
    
    Return all possible palindrome partitioning of s.

    Input :- "aab",  Output: [["aa", "b"], ["a", "a", "b"]]

    Input :- "nitin",  Output: [["nitin"], ["n", "i", "t", "i", "n"], ["n", "iti", "n"]]

    Input :- s = "a",  Output: [["a"]]
*/

const isPalindrome = (str) => {
    let i = 0;
    let j = str.length - 1;

    while (i < j) {
        if (str.charAt(i) !== str.charAt(j)) {
            return false;
        }

        i++;
        j--;
    }
    return true;
};

const palindromePartitioning = (str, ans = "") => {
    if (str.length === 0) {
        console.log(ans);
        return;
    };

    for (let i = 1; i <= str.length; i++) {
        let currentSubstring = str.substring(0, i);
        let remainingString = str.substring(i);

        /*
        if (currentSubstring === currentSubstring.split("").reverse().join("")) { // To check palindrome or not
            palindromePartitioning(remainingString, ans + currentSubstring + " ");
        }
        */

        // OR --> To check palindrome or not.
        if (isPalindrome(currentSubstring)) {
            palindromePartitioning(remainingString, ans + currentSubstring + " ");
        }

    };
};
palindromePartitioning("nitin");


/*
    Output -

    n i t i n 
    n iti n
    nitin
*/




/*<------------------------------------------- Save all answers in an array ------------------------------------------->*/

/*
    📌 Initial call: PalindromePartitioning("nitin", [], [])
    
    🧠 Step-by-step Breakdown:

    1. str = "nitin", ans = [], result = []

        Loop i from 1 to 5:

        i = 1 → current = "n" ✅ palindrome
        → ans = ["n"]
        → Recurse with "itin"

    2. str = "itin", ans = ["n"]

        i = 1 → current = "i" ✅
        → ans = ["n", "i"]
        → Recurse with "tin"

    3. str = "tin", ans = ["n", "i"]

        i = 1 → current = "t" ✅
        → ans = ["n", "i", "t"]
        → Recurse with "in"

    4. str = "in", ans = ["n", "i", "t"]

        i = 1 → current = "i" ✅
        → ans = ["n", "i", "t", "i"]
        → Recurse with "n"

    5. str = "n", ans = ["n", "i", "t", "i"]

        i = 1 → current = "n" ✅
        → ans = ["n", "i", "t", "i", "n"]
        → Recurse with "" (base case)

    6. str = "", ans = ["n", "i", "t", "i", "n"]

        ✅ Push a copy: result = [["n", "i", "t", "i", "n"]]
        Backtrack: pop → ans = ["n", "i", "t", "i"]

    7. Backtrack up all the way to ["n", "i"], then try i = 2 and i = 3 on "tin" (not palindromes), then...

        i = 3 → current = "iti" ✅
        → ans = ["n", "iti"]
        → Recurse with "n"

    8. str = "n", ans = ["n", "iti"]

        i = 1 → current = "n" ✅
        → ans = ["n", "iti", "n"]
        → Recurse with ""

    9. str = "", ans = ["n", "iti", "n"]

        ✅ Push: result = [["n", "i", "t", "i", "n"], ["n", "iti", "n"]]


    10. Backtrack to the topmost call, and now try i = 5 → current = "nitin" ✅
        → ans = ["nitin"]
        → Recurse with "" → push to result

    11. ✅ Final result:

        [
            [ 'n', 'i', 't', 'i', 'n' ],
            [ 'n', 'iti', 'n' ],
            [ 'nitin' ]
        ]

*/

const PalindromePartitioning = (str, ans = [], result = []) => {
    if (str.length === 0) {
        result.push([...ans]);
        return;
    }

    for (let i = 1; i <= str.length; i++) {
        let currentSubstring = str.substring(0, i);
        let remainingString = str.substring(i);

        if (currentSubstring === currentSubstring.split("").reverse().join("")) {
            ans.push(currentSubstring);
            PalindromePartitioning(remainingString, ans, result);
            ans.pop();
        }
    }

    return result;
};
console.log(PalindromePartitioning("nitin"));


/*
    🧠 Time Complexity:

        Let n be the length of the string.

        1. Number of recursive calls:

            - In the worst case (all characters are the same, e.g., "aaaa"), every possible partition is valid because every 
            substring is a palindrome.
            - The number of all possible partitions of a string is 2^(n - 1) (each character has a cut or no cut between it).

        2. Palindrome check cost:

            - Each call checks whether the prefix is a palindrome: O(k) time, where k is the length of the substring (up to n).

        3. Total time:

            - Worst case: you generate up to 2ⁿ partitions.
            - Each partition may involve O(n) palindrome checks and string building.

        ✅ Final Time Complexity: O(n * 2ⁿ)


    🧠 Space Complexity:

        1. Recursion stack:

            - Maximum depth is O(n) (if no cuts at all).

        2. ans array:

            - At most n elements on the path during recursion.

        3. Result array:

            - Stores all valid partitions — in worst case, 2ⁿ partitions, each of size n.

        ✅ Final Space Complexity: O(n * 2ⁿ) --> result array  + O(n)  --> recursion stack and current path


    ✅ Summary:

        | Complexity | Value     |
        |------------|-----------|
        | Time       | O(n * 2ⁿ) |
        | Space      | O(n * 2ⁿ) |
*/