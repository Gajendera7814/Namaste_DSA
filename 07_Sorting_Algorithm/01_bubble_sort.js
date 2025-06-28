/*
    Bubble Sort
    <---------->

    Bubble sort is a simple sorting algorithm that sorts an array by comparing adjacent elements and swapping them if they are not 
    in the desired order.

    Input: nums = [29, 10, 56, 14, 37]  ---→  Output: [10, 14, 29, 37, 56]

    - The number of iterations in Bubble Sort is = (n - 1), where n is the length of the array.

    - In each iteration, the number of comparisons = (n - 1 - i), where i is the current outer loop index.

    - The condition j < arr.length - 1 - i ---> ensures that the last i elements, which are already sorted, are not compared again.


    To optimize the sorting process, use a flag to check if any swapping occurs during an iteration. If no swaps happen, the array 
    is already sorted, and the algorithm can terminate early.
*/

/*
    🔁 Outer Loop Iteration i = 0, [29, 10, 56, 14, 37]

        | Step |  Compare (arr[j], arr[j+1])  |  Swap? | Array State          |
        |------|------------------------------|--------|----------------------|
        | 1    | (29, 10)                     | ✅ Yes | [10, 29, 56, 14, 37] |
        | 2    | (29, 56)                     | ❌ No  | [10, 29, 56, 14, 37] |
        | 3    | (56, 14)                     | ✅ Yes | [10, 29, 14, 56, 37] |
        | 4    | (56, 37)                     | ✅ Yes | [10, 29, 14, 37, 56] |

        ✅ Swaps happened → Continue to next iteration


    🔁 Outer Loop Iteration i = 1, [10, 29, 14, 37, 56]

        | Step | Compare (arr[j], arr[j+1]) |  Swap? | Array State          |
        |------|----------------------------|--------|----------------------|
        | 1    | (10, 29)                   | ❌ No  | [10, 29, 14, 37, 56] |
        | 2    | (29, 14)                   | ✅ Yes | [10, 14, 29, 37, 56] |
        | 3    | (29, 37)                   | ❌ No  | [10, 14, 29, 37, 56] |

        ✅ Swaps happened → Continue to next iteration

    
    🔁 Outer Loop Iteration i = 2, [10, 14, 29, 37, 56]

        | Step | Compare (arr[j], arr[j+1]) | Swap? | Array State            |
        | ---- | ---------------------------- | ----- | ---------------------- |
        | 1    | (10, 14)                     | ❌ No  | [10, 14, 29, 37, 56] |
        | 2    | (14, 29)                     | ❌ No  | [10, 14, 29, 37, 56] |

        ❌ No swaps → Array is sorted → Exit early

        ✅ Final Sorted Array: [10, 14, 29, 37, 56]

*/

const bubbleSort = (arr) => {
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let isSwapped = false;

        for (let j = 0; j < n - 1 - i; j++){
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                isSwapped = true;
            }
        }

        if (!isSwapped) break;
    }
    return arr;
};
console.log(bubbleSort([29, 10, 56, 14, 37])); /* Output:- [ 10, 14, 29, 37, 56 ] */


/*
    ⏱ Time Complexity: O(n²), Comparisons and swaps done in nested loops for unsorted data.

        - Outer loop runs n - 1 times.
        - Inner loop runs up to n - 1 - i times per iteration.

    🧠 Space Complexity: O(1), It sorts the arrain-pla, using only a few extra variables like i, j, and isSwapped.
*/