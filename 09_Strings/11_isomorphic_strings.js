/*
    Isomorphic Strings     Leetcode Problem - 205
    <---------------->     <--------------------->

    Given two strings s and t, determine if they are isomorphic.

    Two strings s and t are isomorphic if the characters in s can be replaced to get t.

    All occurrences of a character must be replaced with another character while preserving the order of characters.
    No two characters may map to the same character, but a character may map to itself.

    
    Example 1:

        Input: s = "egg", t = "add"  
        Output: true

        Explanation:

        {
            s = "egg"  
            t = "add"

            → Map 'e' to 'a' and 'g' to 'd', resulting in the transformed string "add".  
            → Compare it with t = "add".  
            → Since both strings match, return true.
        }


    Example 2:

        Input: s = "foo", t = "bar"  
        Output: false

        Note:- No two characters may map to the same character, but a character may map to itself.

        Explanation:
        
        {
            s = "foo"  
            t = "bar"

            → Map 'f' to 'b' and 'o' to 'a', but the second 'o' cannot map to a different character like 'r'. ❌  
            → This results in "baa", which does not match "bar".  
            → Since the mapping is inconsistent, return false.
        }


    Example 3:

        Input: s = "paper", t = "title"
        Output: true

        Explanation:

        {
            s = "paper"  
            t = "title"

            → Map 'p' to 't', 'a' to 'i', 'e' to 'l', and 'r' to 'e'.  
            → The second 'p' again maps to 't', maintaining consistency.  
            → The transformed string becomes "title", which matches t.  
            → Since the character mapping is consistent and the strings match, return true.
        }
*/ 

/*
    s = "paper", t = "title"

    🔁 Step-by-step Dry Run:

        Initial state:

        mapStoT = {}  → mapping from s → t
        mapTtoS = {}  → mapping from t → s


    🔄 Iteration 0:

        i = 0
        s[0] = 'p', t[0] = 't'

        Mappings don’t exist yet:

        !mapStoT['p'] && !mapTtoS['t'] → true

        So, we create the mapping:

            mapStoT['p'] = 't'
            mapTtoS['t'] = 'p'


    🔄 Iteration 1:

        i = 1
        s[1] = 'a', t[1] = 'i'

        Again, both mappings don’t exist:

        !mapStoT['a'] && !mapTtoS['i'] → true

        Create new mapping:

            mapStoT['a'] = 'i'
            mapTtoS['i'] = 'a'


    🔄 Iteration 2:

        i = 2
        s[2] = 'p', t[2] = 't'

        Now mapping exists, so we check:

        mapStoT['p'] = 't' → matches t[2] ✔️
        mapTtoS['t'] = 'p' → matches s[2] ✔️


        ✅ Pass


    🔄 Iteration 3:

        i = 3
        s[3] = 'e', t[3] = 'l'

        Mappings don’t exist yet:

        !mapStoT['e'] && !mapTtoS['l'] → true

        Create new mapping:

            mapStoT['e'] = 'l'
            mapTtoS['l'] = 'e'


    🔄 Iteration 4:

        i = 4
        s[4] = 'r', t[4] = 'e'

        No mapping yet:

        !mapStoT['r'] && !mapTtoS['e'] → true


        Create new mapping:

            mapStoT['r'] = 'e'
            mapTtoS['e'] = 'r'


    ✅ All checks passed → return true

    ✅ Output: true
*/

/*
    🔧 Logic Behind the Code:

    - Use two hash maps to track character mappings in both directions:

        mapStoT: from string s to t
        mapTtoS: from string t to s

    - Ensure:

        - No character in s maps to two different characters in t
        - And vice versa

    - If mapping is consistent and unique → strings are isomorphic.
*/


/*
    s = "foo",  t = "bar"
    
    🎯 Goal: Check if each character in s maps uniquely and consistently to a character in t and vice versa (isomorphic check).

    🔁 Step-by-step Dry Run:

        Initial:

            mapStoT = {}
            mapTtoS = {}

    🔄 Iteration 0:

        i = 0
        s[0] = 'f', t[0] = 'b'

        Mapping doesn't exist yet:

        !mapStoT['f'] && !mapTtoS['b'] → true

        ✅ So create mapping:

            mapStoT = { f: 'b' }
            mapTtoS = { b: 'f' }


    🔄 Iteration 1:

        i = 1
        s[1] = 'o', t[1] = 'a'

        No mappings yet:

        !mapStoT['o'] && !mapTtoS['a'] → true

        ✅ Create mapping:

            mapStoT = { f: 'b', o: 'a' }
            mapTtoS = { b: 'f', a: 'o' }


    🔄 Iteration 2:

        i = 2
        s[2] = 'o', t[2] = 'r'

        Now mappings exist, so check:

        mapStoT['o'] → 'a'  
        t[2] → 'r'

        mapStoT['o'] !== t[2]  → 'a' !== 'r' ❌

        🚨 ❌ Inconsistent mapping detected → Return false


    🧠 Final Result: false


    🔍 Why?

    - In s, both s[1] and s[2] are 'o', so they must map to the same character.
    - But in t, t[1] = 'a' and t[2] = 'r', which are different.
    - So 'o' would have to map to both 'a' and 'r' — which violates the one-to-one mapping rule.
*/


/*
    Input: s = "far",  t = "boo"


    🧪 Initial Setup:

        s = "far"
        t = "boo"
        mapStoT = {} → mapping from s → t
        mapTtoS = {} → mapping from t → s


    🔁 Iteration Table:

    | Index (i) |  s[i] |  t[i] | mapStoT Exists? | mapTtoS Exists? |  Action / Check                                                                | mapStoT            | mapTtoS            | Result           |
    |-----------|-------|-------|-----------------|-----------------|--------------------------------------------------------------------------------|--------------------|--------------------|------------------|
    | 0         | f     | b     | ❌              | ❌             | Add mapping: f → b, b → f                                                      | { f: 'b' }         | { b: 'f' }         | Continue         |
    | 1         | a     | o     | ❌              | ❌             | Add mapping: a → o, o → a                                                      | { f: 'b', a: 'o' } | { b: 'f', o: 'a' } | Continue         |
    | 2         | r     | o     | ❌              | ✅             | ❌ mapTtoS['o'] !== 'r' (it's 'a') → inconsistent reverse mapping → return ❌ | —                  | —                  | Return false     |

    ❌ Output: false


    🔍 Why?

    - 'o' in t maps to both 'a' and 'r', which violates the one-to-one mapping rule (reverse mapping breaks).
    - Therefore, "far" and "boo" are not isomorphic.
*/

const isIsomorphic = (s, t) => {
    let mapStoT = {};
    let mapTtoS = {};

    for (let i = 0; i < s.length; i++) {
        if (!mapStoT[s[i]] && !mapTtoS[t[i]]) {
            mapStoT[s[i]] = t[i];
            mapTtoS[t[i]] = s[i];
        } else if (mapStoT[s[i]] !== t[i]) {
            return false;
        } else if (mapTtoS[t[i]] !== s[i]) {
            return false;
        }
    }

    return true;
};
console.log(isIsomorphic("far", "boo"));      // Output: false
console.log(isIsomorphic("foo", "bar"));      // Output: false
console.log(isIsomorphic("paper", "title"));  // Output: true


/*
    ⏱️ Time Complexity: O(n)

        - The loop runs n times, where n = s.length
        - All operations inside the loop (map lookup, assignment, comparison) are O(1) (average-case for JavaScript objects)

    🧠 Space Complexity: O(n)

        - mapStoT and mapTtoS can each store at most n key-value pairs in the worst case (each character is unique)
        - So, space used = O(n) for each map
*/