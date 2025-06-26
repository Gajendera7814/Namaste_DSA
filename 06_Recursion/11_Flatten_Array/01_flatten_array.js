/*
    Problem Statement: Flatten a Nested Array

    You are given an array that may contain integers or nested arrays of integers, at any level of depth. Your task is to return 
    a new array that contains all the integers in a single, flat structure, preserving the original left-to-right order.

    Input: [1, [2, [3, 4], 5], 6],  Output: [1, 2, 3, 4, 5, 6]

    Input: [1, 2, [3, 4, [5, 6], [7], [8, 9, [10]]]],  Output: [1, 2, 3, 4,  5, 6, 7, 8, 9, 10 ]
*/

/*
    Initial call: flatternArr([1, [2, [3, 4], 5], 6])

    🔹 First Call: [1, [2, [3, 4], 5], 6]

        1 → Not array → push → output = [1]
        [2, [3, 4], 5] → Array → recurse

    🔹 Second Call: [2, [3, 4], 5]

        2 → Not array → push → output = [1, 2]
        [3, 4] → Array → recurse

    🔹 Third Call: [3, 4]

        3 → Not array → push → output = [1, 2, 3]
        4 → Not array → push → output = [1, 2, 3, 4]
        return to previous (second call)

    Back to Second Call -

        5 → Not array → push → output = [1, 2, 3, 4, 5]
        return to First Call

    Back to First Call -

        6 → Not array → push → output = [1, 2, 3, 4, 5, 6]

    ✅ Final Output: [1, 2, 3, 4, 5, 6]


    📌 Recursion Stack Summary:

    flatternArr([1, [2, [3, 4], 5], 6])
    └─ flatternArr([2, [3, 4], 5])
        └─ flatternArr([3, 4])
*/

const flatternArr = (arr, output = []) => {
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            flatternArr(arr[i], output);
        } else {
            output.push(arr[i]);
        }
    }
    
    return output;
};
console.log(flatternArr([1, [2, [3, 4], 5], 6]));
console.log(flatternArr([1, 2, [3, 4, [5, 6], [7], [8, 9, [10]]]]));
