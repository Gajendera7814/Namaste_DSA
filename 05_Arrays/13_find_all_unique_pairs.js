/*
    Find All Unique Pairs That Sum to K (Each Element Used Once)

    Example 1:

        Input: [1, 2, 3, 4, 5, 6, 7],  k = 10,  Output: [ [4, 6], [3, 7] ]

    Example 2:

        Input: [2, 4, 6, 4, 6],  k = 8,  Output: [ [2, 6], [4, 4] ]

    
    Example 3:

        Input: [1, 9, 3, 7, 5, 5],  k = 10, Output: [ [1, 9], [3, 7], [5, 5] ]

    Example 4:

        Input: [1, 2, 3],  k = 100, Output: []

*/

const findPair = (arr, k) => {
    const seen = new Set();
    const result = [];

    for (let num of arr) {
        const complement = k - num;

        if (seen.has(complement)) {
            result.push([complement, num]);
            seen.delete(complement); // prevent reuse
        } else {
            seen.add(num);
        }
    }

    return result;
};

console.log(findPair([1, 2, 3, 4, 5, 6, 7], 10));


/*
    ⏰ Time Complexity: O(n)
    
    💾 Space Complexity: O(n)
*/