/*
    Merge Sort (Divide & Conqure algorithm)
    <-------------------------------------->

    The merge sort algorithm closely follows the divide-and-conquer paradigm. Intuitively, it operates as follows.

        1. Divide: Divide the n-elements sequence to be sorted into two sub-sequences of n/2 elements each recursively.
        
        2. Conquer: Sort the two sub-sequences recursively using merge sort.
        
        3. Combine: Merge the two sorted sub-sequences to produce the sorted answer.

    Input: [7, 3, 2 16, 24, 4, 11, 9],   Output: [2, 3, 4, 7, 9, 11, 16, 24]
*/

/*
    🟨 Step 1: Initial Call
    
        mergeSort([48, 36, 13, 52, 19, 94, 21])

        Length = 7 → Split into:

        Left: [48, 36, 13],  Right: [52, 19, 94, 21]

    
    🟨 Step 2: Left = [48, 36, 13]

        🔸 Sub-split:

        [48] → return (length = 1)
        
        [36, 13] → split:

            [36] → return
            [13] → return


    🔹 Merge [36] and [13] → merge([36], [13])

        | Compare   | Result array |
        |-----------|--------------|
        | 36 > 13   |  [13]        |
        | Left done |  [13, 36]    |

        
    🔁 Merge [48] and [13, 36] → merge([48], [13, 36])

        | Compare   | Result array  |
        |-----------|---------------|
        | 48 > 13   |  [13]         |
        | 48 > 36   |  [13, 36]     |
        | Left done |  [13, 36, 48] |

        ✅ Result of [48, 36, 13] = [13, 36, 48]

    
    🟨 Step 3: Right = [52, 19, 94, 21]

        🔸 Sub-split:

        Left = [52, 19]

            [52] → return
            [19] → return

            Merge → merge([52], [19]) → [19, 52]

            | Compare   | Result array |
            |-----------|--------------|
            | 52 > 19   |  [19]        |
            | Left done |  [19, 52]    |


        Right = [94, 21]

            [94] → return
            [21] → return
            Merge → merge([94], [21]) → [21, 94]

            | Compare   | Result array |
            |-----------|--------------|
            | 94 > 21   |  [21]        |
            | Left done |  [21, 94]    |


    🔁 Merge [19, 52] and [21, 94]

        | Compare   | Result array      |
        |-----------|-------------------|
        | 19 < 21   |  [19]             |
        | 52 > 21   |  [19, 21]         |
        | 52 < 94   |  [19, 21, 52]     |
        | Left done |  [19, 21, 52, 94] |

        ✅ Result of [52, 19, 94, 21] = [19, 21, 52, 94]


    🟩 Final Merge: [13, 36, 48] and [19, 21, 52, 94]

        | Compare   | Result array                  |
        |-----------|-------------------------------|
        | 13 < 19   |  [13]                         |
        | 36 > 19   |  [13, 19]                     |
        | 36 > 21   |  [13, 19, 21]                 |
        | 36 < 52   |  [13, 19, 21, 36]             |
        | 48 < 52   |  [13, 19, 21, 36, 48]         |
        | Left done |  [13, 19, 21, 36, 48, 52, 94] |

    
        ✅ Final Sorted Array: [13, 19, 21, 36, 48, 52, 94]
*/

const mergeSort = (arr) => {
    if (arr.length <= 1) return arr;

    let mid = Math.floor(arr.length / 2);
  
    let left = mergeSort(arr.slice(0, mid));
    let right = mergeSort(arr.slice(mid));
  
    return merge(left, right);
};
  
const merge = (left, right) => {
    let sortedArr = [];
    let i = 0;
    let j = 0;
  
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            sortedArr.push(left[i]);
            i++;
        } else {
            sortedArr.push(right[j]);
            j++;
        }
    }

    return [...sortedArr, ...left.slice(i), ...right.slice(j)];
};
console.log(mergeSort([48, 36, 13, 52, 19, 94, 21])); /* Output: [13, 19, 21, 36, 48, 52, 84] */


/*
    ⏱ Time Complexity: O(n log n)
    🧠 Space Complexity: O(n)
*/