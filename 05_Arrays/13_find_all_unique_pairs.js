/*
    Find All Unique Pairs That Sum to K (Each Element Used Once)
    <----------------------------------------------------------->

    Example 1:

        Input: [1, 2, 3, 4, 5, 6, 7],  k = 10,  Output: [ [4, 6], [3, 7] ]

    Example 2:

        Input: [2, 4, 6, 4, 6],  k = 8,  Output: [ [2, 6], [4, 4] ]

    
    Example 3:

        Input: [1, 9, 3, 7, 5, 5],  k = 10, Output: [ [1, 9], [3, 7], [5, 5] ]

    Example 4:

        Input: [1, 2, 3],  k = 100, Output: []

*/

/*
    🔢 Input: findPair([1, 2, 3, 4, 5, 6, 7], 10)
    
    ▶️ Initial State:

        seen = Set {}
        result = []
        k = 10

    🔁 Loop Through Array:

        1️⃣ num = 1

            complement = 10 - 1 = 9
            9 not in seen
            → Add 1 to seen
            ✅ seen = {1}


        2️⃣ num = 2

            complement = 8
            8 not in seen
            → Add 2 to seen
            ✅ seen = {1, 2}


        3️⃣ num = 3

            complement = 7
            7 not in seen
            → Add 3 to seen
            ✅ seen = {1, 2, 3}


        4️⃣ num = 4

            complement = 6
            6 not in seen
            → Add 4 to seen
            ✅ seen = {1, 2, 3, 4}


        5️⃣ num = 5

            complement = 5
            5 not in seen
            → Add 5 to seen
            ✅ seen = {1, 2, 3, 4, 5}


        6️⃣ num = 6

            complement = 4
            ✅ 4 is in seen
            → Add [4, 6] to result
            → Remove 4 from seen
            ✅ result = [[4, 6]]
            ✅ seen = {1, 2, 3, 5}


        7️⃣ num = 7

            complement = 3
            ✅ 3 is in seen
            → Add [3, 7] to result
            → Remove 3 from seen
            ✅ result = [[4, 6], [3, 7]]
            ✅ seen = {1, 2, 5}

    ✅ Loop Ends

    🎯 Final Output: [[4, 6], [3, 7]]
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
console.log(findPair([1, 2, 3], 100));
console.log(findPair([2, 4, 6, 4, 6], 8));
console.log(findPair([1, 9, 3, 7, 5, 5], 10));
console.log(findPair([1, 2, 3, 4, 5, 6, 7], 10));


/*
    ⏰ Time Complexity: O(n)

    💾 Space Complexity: O(n)
*/




/*<-------------------------------------------- Two-Pointer Approach -------------------------------------------->*/

const findPairTwoPointer = (arr, k) => {
    const result = [];
    arr.sort((a, b) => a - b);

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        const sum = arr[left] + arr[right];

        if (sum === k) {
            result.push([arr[left], arr[right]]);
            left++;
            right--;
        } else if (sum < k) {
            left++;
        } else {
            right--;
        }
    };

    return result;
};
console.log(findPairTwoPointer([2, 4, 6, 4, 6], 8)); /* Output: [ [2, 6], [4, 4] ] */

console.log(findPairTwoPointer([1, 2, 3, 4, 5, 6, 7], 10)); /* Output: [ [3, 7], [4, 6] ] */

/*
    ⏰ Time Complexity: O(n log n)

        - Sorting the array	O(n log n)
        - Two-pointer traversal	O(n)

        Total = O(n log n)

    💾 Space Complexity: O(p) (for result) or up to O(n) in worst case
*/



/*
    ✅ Final Recommendation

        | Scenario                               | Best Approach              |
        |----------------------------------------|----------------------------|
        | Input is unsorted & must stay that way | Set-based                  |
        | Input is already sorted                | Two-pointer                |
        | Want minimal memory usage              | Two-pointer                |
        | Want fastest runtime overall           | Set-based (O(n))           |
        | Need to return indices                 | Set or Map-based is easier |

    ✅ TL;DR

        🔥 Use Set-based if you want speed and the array is unsorted.
        🔥 Use Two-pointer if the array is already sorted or you're optimizing for space.
*/