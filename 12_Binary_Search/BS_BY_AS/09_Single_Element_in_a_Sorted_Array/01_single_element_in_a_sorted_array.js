/*
    Single Element in a Sorted Array      Leetcode Problem - 540
    <------------------------------->     <--------------------->

    You are given a sorted array consisting of only integers where every element appears exactly twice, except for 
    one element which appears exactly once.

    👉 Return the single element that appears only once.

    ✅ Your solution must run in O(log n) time and O(1) space.


    🔁 Example 1:

        🔸 Input: nums = [1, 1, 2, 3, 3, 4, 4, 8, 8],  Output: 2

    🔁 Example 2:

        🔸 Input: nums = [3, 3, 7, 7, 10, 11, 11],  Output: 10
*/

/*
    🎯 Steps Follows
    <--------------->

    ✅ Use binary search between left (l) and right (r)
    
    🔁 At each mid (m):
    
        🔸 If arr[m] === arr[m - 1], count elements on the left
        
        🔹 If that count is odd → single lies left → r = m - 2
    
        🔸 If count is even → single lies right → l = m + 1
        
        🔹 Same logic applies if arr[m] === arr[m + 1]
        
        🔸 If neither left nor right match → return arr[m]
*/

/*
    🎯 Example 1: [1, 1, 2, 2, 3, 3, 4, 8, 8] → Output: 4

        | Iteration | start | end | mid |  arr[mid] | Comparison                                    | Action                            | New start | New end |
        |-----------|-------|-----|-----|-----------|-----------------------------------------------|-----------------------------------|-----------|---------|
        | 1         | 0     | 8   | 4   | 3         | arr[4] = arr[5] → right pair                  | leftCount = 4 (even) → move right | 6         | 8       |
        | 2         | 6     | 8   | 7   | 8         | arr[7] = arr[8] → right pair                  | leftCount = 1 (odd) → move left   | 6         | 6       |
        | 3         | 6     | 6   | 6   | 4         | arr[6] ≠ arr[5], arr[6] ≠ arr[7] → single     | Return 4                          | -         | -       |

        ✅ Output: 4


    🎯 Example 2: [1, 1, 2, 3, 3, 4, 4, 8, 8] → Output: 2

        | Iteration | start | end | mid |  arr[mid] | Comparison                                    | Action                            | New start | New end |
        |-----------|-------|-----|-----|-----------|-----------------------------------------------|-----------------------------------|-----------|---------|
        | 1         | 0     | 8   | 4   | 3         | arr[4] = arr[3] → left pair                   | leftCount = 2 (even) → move right | 5         | 8       |
        | 2         | 5     | 8   | 6   | 4         | arr[6] = arr[5] → left pair                   | leftCount = 0 (even) → move right | 7         | 8       |
        | 3         | 7     | 8   | 7   | 8         | arr[7] = arr[8] → right pair                  | leftCount = 2 (even) → move right | 9         | 8       |
        | -         | -     | -   | 2   | 2         | arr[2] ≠ arr[1], arr[2] ≠ arr[3] → single     | Return 2                          | -         | -       |

        ✅ Output: 2


    🎯 Example 3: [1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6] → Output: 4

        | Iteration | start | end | mid |  arr[mid] | Comparison                                    | Action                            | New start | New end |
        |-----------|-------|-----|-----|-----------|-----------------------------------------------|-----------------------------------|-----------|---------|
        | 1         | 0     | 10  | 5   | 3         | arr[5] = arr[4] → left pair                   | leftCount = 4 (even) → move right | 6         | 10      |
        | 2         | 6     | 10  | 8   | 5         | arr[8] = arr[7] → left pair                   | leftCount = 1 (odd) → move left   | 6         | 6       |
        | 3         | 6     | 6   | 6   | 4         | arr[6] ≠ arr[5], arr[6] ≠ arr[7] → single     | Return 4                          | -         | -       |

        ✅ Output: 4


    🎯 Example 4: [1, 1, 2, 3, 3, 4, 4, 5, 5, 6, 6] → Output: 2

        | Iteration | start | end | mid | xarr[mid] | Comparison                                    | Action                            | New start | New end |
        |-----------|-------|-----|-----|-----------|-----------------------------------------------| ----------------------------------|-----------|---------|
        | 1         | 0     | 10  | 5   | 3         | arr[5] = arr[4] → left pair                   | leftCount = 2 (even) → move right | 6         | 10      |
        | 2         | 6     | 10  | 8   | 5         | arr[8] = arr[7] → left pair                   | leftCount = 1 (odd) → move left   | 6         | 6       |
        | -         | -     | -   | 2   | 2         | arr[2] ≠ arr[1], arr[2] ≠ arr[3] → single     | Return 2                          | -         | -       |

        ✅ Output: 2
*/

const singleNonDuplicate = (arr) => {
    let start = 0;
    let end = arr.length - 1;

    while (start <= end) {
        let mid = start + Math.floor((end - start) / 2);

        /* Case 1: mid forms a pair with its left neighbor. */
        if (arr[mid] === arr[mid - 1]) {
            let leftCount = (mid - 1) - start;

            /* If left side has an odd count, then the single element must lie on the left side. */
            if (leftCount % 2 === 1) {
                end = mid - 2;
            }
            /* Otherwise, the single element is on the right side. */
            else {
                start = mid + 1;
            }
        }

        /* Case 2: mid forms a pair with its right neighbor. */
        else if (arr[mid] === arr[mid + 1]) {
            let leftCount = mid - start;

            /* If left side has an odd count, then the single element must lie on the left. */
            if (leftCount % 2 === 1) {
                end = mid - 1;
            }
            /* Otherwise, the single element lies on the right. */
            else {
                start = mid + 2;
            }
        }
        /* Case 3: mid does not form a pair with either side. This means arr[mid] is the single element. */
        else {
            return arr[mid];
        }
    }
};
console.log(singleNonDuplicate([1, 1, 2, 2, 3, 4, 4, 8, 8])); // Output: 3

console.log(singleNonDuplicate([1, 1, 2, 2, 3, 3, 4, 8, 8])); // Output: 4
console.log(singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8])); // Output: 2

console.log(singleNonDuplicate([1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6])); // Output: 4
console.log(singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 5, 5, 6, 6])); // Output: 2