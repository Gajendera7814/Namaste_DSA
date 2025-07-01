/*
    Find All Duplicates in an Array     Leetcode Problem - 442
    <------------------------------>    <--------------------->

    Given an integer array nums of length n where all the integers of nums are in the range [1, n] and each integer appears 
    at most twice, return an array of all the integers that appears twice.

    You must write an algorithm that runs in O(n) time and uses only constant auxiliary space, excluding the space needed to 
    store the output

    Example 1:

        Input: nums = [4, 3, 2, 7, 8, 2, 3, 1],  Output: [2, 3]

    Example 2:

        Input: nums = [1, 1, 2],  Output: [1]

    Example 3:

        Input: nums = [1],  Output: []
*/

/*
    In this question range given from 1 to n then blindly apply cyclic sort algorithm.
*/


/*
    🔄 Purpose of Algorithm:

        The algorithm is trying to sort elements such that each number n is at index n - 1, and then find which elements are 
        not in the correct position — indicating duplicates.


    ✅ Initial Values: arr = [4, 3, 2, 7, 8, 2, 3, 1],  index = 0
    
    
    🌀 Cyclic Sort Phase:

    ➤ index = 0

        arr[0] = 4, so correctIndex = 3 ---> arr[0] (4) !== arr[3] (7)
        ➡️ swap arr[0] and arr[3] ---> arr = [7, 3, 2, 4, 8, 2, 3, 1]

    ➤ index = 0

        arr[0] = 7 → correctIndex = 6 ---> arr[0] (7) !== arr[6] (3)
        ➡️ swap arr[0] and arr[6] ---> arr = [3, 3, 2, 4, 8, 2, 7, 1]

    ➤ index = 0

        arr[0] = 3 → correctIndex = 2 ---> arr[0] !== arr[2] → 3 !== 2
        ➡️ swap arr[0] and arr[2] ---> arr = [2, 3, 3, 4, 8, 2, 7, 1]

    ➤ index = 0

        arr[0] = 2 → correctIndex = 1 ---> arr[0] !== arr[1] → 2 !== 3
        ➡️ swap arr[0] and arr[1] ---> arr = [3, 2, 3, 4, 8, 2, 7, 1]

    ➤ index = 0

        arr[0] = 3 → correctIndex = 2 ---> arr[0] === arr[2] → Duplicate detected
        ➡️ increment index = 1

    ➤ index = 1

        arr[1] = 2 → correctIndex = 1 ---> arr[1] === arr[1]
        ➡️ increment index = 2

    ➤ index = 2

        arr[2] = 3 → correctIndex = 2 ---> arr[2] === arr[2]
        ➡️ increment index = 3

    ➤ index = 3

        arr[3] = 4 → correctIndex = 3
        ➡️ increment index = 4

    ➤ index = 4

        arr[4] = 8 → correctIndex = 7 ---> arr[4] !== arr[7] → 8 !== 1
        ➡️ swap ---> arr = [3, 2, 3, 4, 1, 2, 7, 8]

    ➤ index = 4

        arr[4] = 1 → correctIndex = 0 ---> arr[4] !== arr[0] → 1 !== 3
        ➡️ swap ---> arr = [1, 2, 3, 4, 3, 2, 7, 8]

    ➤ index = 4

        arr[4] = 3 → correctIndex = 2 ---> arr[4] === arr[2] → Duplicate
        ➡️ increment index = 5

    ➤ index = 5

        arr[5] = 2 → correctIndex = 1 ---> arr[5] === arr[1] → Duplicate
        ➡️ increment index = 6

    ➤ index = 6 → arr[6] = 7 → already correct

        ➡️ increment index = 7

    ➤ index = 7 → arr[7] = 8 → correct

        ➡️ increment index = 8 → Done

    📦 Final arr = [1, 2, 3, 4, 3, 2, 7, 8]

        Now loop through to find values that don't match their indices + 1:

        index = 0 → arr[0] === 1 → OK  
        index = 1 → arr[1] === 2 → OK  
        index = 2 → arr[2] === 3 → OK  
        index = 3 → arr[3] === 4 → OK  
        index = 4 → arr[4] !== 5 → push 3  
        index = 5 → arr[5] !== 6 → push 2  
        index = 6 → arr[6] === 7 → OK  
        index = 7 → arr[7] === 8 → OK
        
    ✅ Final Answer: [3, 2]
*/

const findDuplicates = (arr) => {
    let index = 0;

    while (index < arr.length) {
        const correctIndex = arr[index] - 1;

        if (arr[index] !== arr[correctIndex]) {
            [arr[index], arr[correctIndex]] = [arr[correctIndex], arr[index]];
        } else {
            index++;
        }
    }

    let ans = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== (i + 1)) {
            ans.push(arr[i]);
        }
    }

    return ans;
};
console.log(findDuplicates([1])); // Output: []
console.log(findDuplicates([1, 1, 2])); // Output: [1]
console.log(findDuplicates([4, 3, 2, 7, 8, 2, 3, 1])); // Output: [3, 2]

/*
    ⏱️ Time Complexity: O(n)
    📦 Space Complexity: O(1), excluding output array.
*/