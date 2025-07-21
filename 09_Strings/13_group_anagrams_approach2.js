/*
    Group Anagrams    Leetcode Problem - 49
    <------------>    <-------------------->

    Given an array of strings strs, group the anagrams together. You can return the answer in any order.

    Example 1:

        Input: strs = ["eat", "tea", "tan", "ate", "nat", "bat"]

        Output: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]

        Explanation:

            - There is no string in strs that can be rearranged to form "bat".
            - The strings "nat" and "tan" are anagrams as they can be rearranged to form each other.
            - The strings "ate", "eat", and "tea" are anagrams as they can be rearranged to form each other.

    Example 2:

        Input: strs = [""],  Output: [[""]]

    Example 3:

        Input: strs = ["a"],  Output: [["a"]]
*/


/*<------------------------------------- Group Anagrams → Approach 2 → Hashed Key ------------------------------------->*/

/*
    🧠 Purpose:

        - Group anagrams without sorting — instead, use a frequency count of characters to build a unique key for each group.


    ✅ Input: ["eat", "tea", "tan", "ate", "nat", "bat"]
    

    🧪 Dry Run Step-by-Step:


    🔄 1. Input: "eat"

        freqArr: e = 1, a = 1, t = 1 → rest = 0

        Key: "a1b0c0...e1...t1..." → (e.g. "a1b0c0d0e1f0...t1...")

        Add to map: map = { "a1b0c0...e1...t1...": ["eat"] }
    

    🔄 2. Input: "tea"

        Same frequency as "eat" → same key

        Add to same group: map = { "a1b0c0...e1...t1...": ["eat", "tea"] }
        

    🔄 3. Input: "tan"

        freqArr: t = 1, a = 1, n = 1 → rest = 0

        Key: "a1b0c0...n1...t1..."

        Add to new group:

        map = {
            "a1b0c0...e1...t1...": ["eat", "tea"],
            "a1b0c0...n1...t1...": ["tan"]
        }
    

    🔄 4. Input: "ate"

        - Same key as "eat" and "tea"
        - Add to existing group:

        map = {
            "a1b0c0...e1...t1...": ["eat", "tea", "ate"],
            "a1b0c0...n1...t1...": ["tan"]
        }
    

    🔄 5. Input: "nat"

        - Same key as "tan"
        - Add to existing group:

        map = {
            "a1b0c0...e1...t1...": ["eat", "tea", "ate"],
            "a1b0c0...n1...t1...": ["tan", "nat"]
        }
    

    🔄 6. Input: "bat"

        b = 1, a = 1, t = 1 → new unique key

        Add to new group:

        map = {
            "a1b0c0...e1...t1...": ["eat", "tea", "ate"],
            "a1b0c0...n1...t1...": ["tan", "nat"],
            "a1b1...t1...": ["bat"]
        }

    ✅ Final Output: [ [ 'eat', 'tea', 'ate' ], [ 'tan', 'nat' ], [ 'bat' ] ]
*/

const groupAnagrams = (strs) => {
    let map = {};  /* To store groups of anagrams, using frequency-based keys */

    for (let i = 0; i < strs.length; i++) {
        /* Step 1: create a frequency array of size 26 for lowercase letters */
        let freqArr = Array(26).fill(0);
        let newStr = strs[i];

        /* Step 2: Count frequency of each character */
        for (let j = 0; j < newStr.length; j++) {
            let index = newStr[j].charCodeAt() - 'a'.charCodeAt(); /* map 'a' to 0, 'b' to 1, etc. */
            freqArr[index]++;
        }

        /* Step 3: Create a unique key based on the frequency array */
        let key = "";
        for (let k = 0; k < 26; k++) {
            key = key + String.fromCharCode(k + 'a'.charCodeAt()) + freqArr[k];
        }

        /* Step 4: Group by key in the map */
        if (!map[key]) {
            map[key] = [newStr];
        } else {
            map[key].push(newStr);
        }
    }

    /* Step 5: Return the grouped anagrams */
    return [...Object.values(map)];
};
console.log(groupAnagrams([""]));  // Output: [ [ '' ] ]
console.log(groupAnagrams(["a"])); // Output: [ [ 'a' ] ]
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

/* Output: [ [ 'eat', 'tea', 'ate' ], [ 'tan', 'nat' ], [ 'bat' ] ] */


/*
    📌 Code Recap (Key Operations):

        for (let i = 0; i < strs.length; i++) {
            let freqArr = Array(26).fill(0);             → O(26)
            for (let j = 0; j < newStr.length; j++) {    → O(k)
                freqArr[...]++;                          → O(1)
            }

            let key = "";
            for (let k = 0; k < 26; k++) {               → O(26)
                key += ...                               → O(1) per char/number
            }

            map[key] = ...                               → O(1) insert
        }


    🔢 Let:

        n = number of strings in the input array strs
        k = maximum length of any string


    ⏱️ Time Complexity:

        For each of the n strings:

        - Building freqArr → O(k)
        - Building the key string from freqArr → O(26) = O(1)
        - Map insert or update → O(1)

        ✅ So for each string: O(k + 26) = O(k)
        ✅ Total for all strings: O(n × k)


    🧠 Space Complexity:

        Map size: At most n unique keys (if no two strings are anagrams)

            → Stores all strings: O(n × k) in total characters

        Key string: Each key is O(26) = O(1)

        Frequency array: Temporary O(26) = O(1) reused in each iteration

        ✅ Total space complexity: O(n × k)
*/