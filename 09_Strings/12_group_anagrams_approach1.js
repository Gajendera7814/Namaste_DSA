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


/*<------------------------------------- Group Anagrams → Approach 1 → Sorted Key ------------------------------------->*/

/*
    Input: ["eat", "tea", "tan", "ate", "nat", "bat"]
    
    🎯 Goal: Group words that are anagrams of each other.


    🔧 Initial Setup:

        strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
        map = {}
    
    🔄 Iteration 0:

        strs[0] = "eat"
        sortedStr = "aet" → from "eat".split("").sort().join("")

        ✅ "aet" not in map → create:

        map = {"aet": ["eat"]}


    🔄 Iteration 1:

        strs[1] = "tea"
        sortedStr = "aet" (same as before)

        ✅ Already in map → push to group:

        map = {"aet": ["eat", "tea"]}
        

    🔄 Iteration 2:

        strs[2] = "tan"
        sortedStr = "ant"

        ✅ Not in map → create:

        map = {
            "aet": ["eat", "tea"],
            "ant": ["tan"]
        }
        

    🔄 Iteration 3:

        strs[3] = "ate"
        sortedStr = "aet"

        ✅ Exists → push:

        map = {
            "aet": ["eat", "tea", "ate"],
            "ant": ["tan"]
        }
        

    🔄 Iteration 4:

        strs[4] = "nat"
        sortedStr = "ant"

        ✅ Exists → push:

        map = {
            "aet": ["eat", "tea", "ate"],
            "ant": ["tan", "nat"]
        }
        

    🔄 Iteration 5:

        strs[5] = "bat"
        sortedStr = "abt"

        ✅ Not in map → create:

        map = {
            "aet": ["eat", "tea", "ate"],
            "ant": ["tan", "nat"],
            "abt": ["bat"]
        }
    

    🏁 Final Step: return Object.values(map);  →  extract the grouped values

    Final Output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
*/

/*
    Note →  Sorting → Key that should identify anagram uniquely. 
*/

const groupAnagrams = (strs) => {
    let map = {};

    for (let i = 0; i < strs.length; i++) {
        let sortedStr = strs[i].split("").sort().join("");

        if (!map[sortedStr]) {
            map[sortedStr] = [strs[i]];
        } else {
            map[sortedStr].push(strs[i]);
        }
    }

    return [...Object.values(map)];
};
console.log(groupAnagrams([""]));  // Output: [ [ '' ] ]
console.log(groupAnagrams(["a"])); // Output: [ [ 'a' ] ]
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])); 

/* Output: [ [ 'eat', 'tea', 'ate' ], [ 'tan', 'nat' ], [ 'bat' ] ] */

/*
    🔢 Let: n = number of strings in strs,  m = maximum length of a single string

    ⏱️ Time Complexity:

        For each string:

        - split("") → O(m)
        - sort() → O(m log m)
        - join("") → O(m)

        So, sorting each string takes O(m log m) time.

        ✅ Total time for all n strings: O(n × m log m)


    🧠 Space Complexity: O(n × m)

        Internal Storage:

        - map stores up to n strings, grouped by sorted form.
        - Each string is stored once → O(n × m) total characters in output.

        Temporary:

        - Each sorted string is created in O(m) space (temporary for each iteration).
        - JS object keys (map) use the sorted strings O(m) per key, worst case all different).

        ✅ Total space: O(n × m)
*/