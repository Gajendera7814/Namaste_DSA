/*
    Selection Sort
    <------------->

    The selection sort is a combination of searching and sorting. it sorts an array by repeatedly finding the minimum element from 
    the unsorted part of the array and putting it at the beginning.

    Input: nums = [29, 10, 56, 14, 37] ----->  Output: [10, 14, 29, 37, 56]

    Number of iterations = n - 1

    --> [29, 10, 56, 14, 37]
            ---------------> find smaller element (10 is smaller element then swap with 29)
    --> [10, 29, 56, 14, 37]
                ---------------> find smaller element (14 is smaller element then swap with 29)
    --> [10, 14, 56, 29, 37]
                    ---------------> find smaller element (29 is smaller element then swap with 56)
    --> [10, 14, 29, 56, 37]
                        ---------------> find smaller element (37 is smaller element then swap with 56)
    --> [10, 14, 29, 37, 56]
    
    Final Result :- [10, 14, 29, 37, 56]
*/

/*
    Dry Run :-

    Iteration - 1  [29, 10, 56, 14, 37]

        🔁 i = 0, minElem = 0 (value at arr[0] is 29), Inner Loop (j = 1 to 4)

        - Compare arr[minElem] = 29 with arr[1] = 10 Since 10 < 29, update minElem = 1.
        - Compare arr[minElem] = 10 with arr[2] = 56 Since 56 > 10, no change in minElem.
        - Compare arr[minElem] = 10 with arr[3] = 14 Since 14 > 10, no change in minElem.
        - Compare arr[minElem] = 10 with arr[4] = 37 Since 37 > 10, no change in minElem.
    
        👉 Swap: Since minElem = 1 and i = 0, swap arr[0] and arr[1].
        
        arr = [10, 29, 56, 14, 37]


    Iteration - 2  [10, 29, 56, 14, 37]
        
        🔁 i = 1, minElem = 1 (value at arr[1] is 29), Inner Loop (j = 2 to 4)

        - Compare arr[minElem] = 29 with arr[2] = 56 Since 56 > 29, no change in minElem.
        - Compare arr[minElem] = 29 with arr[3] = 14 Since 14 < 29, update minElem = 3.
        - Compare arr[minElem] = 14 with arr[4] = 37 Since 37 > 14, no change in minElem.

        👉 Swap: Since minElem = 3 and i = 1, swap arr[1] and arr[3].
        
        arr = [10, 14, 56, 29, 37]


    Iteration - 3  [10, 14, 56, 29, 37]

        🔁 i = 2, minElem = 2 (value at arr[2] is 56), Inner Loop (j = 3 to 4)

        - Compare arr[minElem] = 56 with arr[3] = 29: Since 29 < 56, update minElem = 3.
        - Compare arr[minElem] = 29 with arr[4] = 37: Since 37 > 29, no change in minElem.
        
        👉 Swap: Since minElem = 3 and i = 2, swap arr[2] and arr[3].
        
        arr = [10, 14, 29, 56, 37]


    Iteration - 4  [10, 14, 29, 56, 37]

        🔁 i = 3, minElem = 3 (value at arr[3] is 56), Inner Loop (j = 4)

        Compare arr[minElem] = 56 with arr[4] = 37: Since 37 < 56, update minElem = 4.

        👉 Swap: Since minElem = 4 and i = 3, swap arr[3] and arr[4].

        arr = [10, 14, 29, 37, 56]


    Iteration - 5  [10, 14, 29, 37, 56]

        🔁 i = 4, minElem = 4 (value at arr[4] is 56), No inner loop runs as j = 5 is out of bounds.

        👉 No swap needed as minElem = i.

        
    Final Result: [10, 14, 29, 37, 56]
*/

const selectionSort = (arr) => {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minElem = i;

        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minElem]) {
                minElem = j;
            }
        }

        if (minElem !== i) {
            [arr[i], arr[minElem]] = [arr[minElem], arr[i]];
        }
    }
    return arr;
};
console.log(selectionSort([29, 10, 56, 14, 37])); /* Output: [ 10, 14, 29, 37, 56 ] */


/*
    ⏱ Time Complexity: O(n²)

        - Outer loop runs n - 1 times.
        - Inner loop runs from i + 1 to n, leading to roughly (n * (n - 1)) / 2 comparisons.

    🧠 Space Complexity: O(1), The sort is done in-place, using only a few auxiliary variables (i, j, minElem).
*/