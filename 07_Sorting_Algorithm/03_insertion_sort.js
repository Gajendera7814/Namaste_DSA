/*
    📌 What is Insertion Sort?

        Insertion sort is a simple sorting algorithm that works the way we sort playing cards in our hands. we choose one card at
        a time and insert it into the sorted part of our hand.

    ✅ Why use the while loop?

        The while loop is used to:

        1. Compare the current element (currElem) with elements to its left (arr[prevElem]).
        2. Shift larger elements to the right to make space for currElem.
        3. Stop when:

            - The left element is not greater than the current element.
            - Or we’ve reached the beginning of the array (prevElem < 0).

        > This loop is the heart of insertion sort — it inserts the element into its correct position.
*/


/*
    📊 Dry Run on [5, 1, 6, 2, 4, 3]

    | Step |  i  |  currElem  | Comparison Loop                             | Array After Insertion |
    |------|-----|------------|---------------------------------------------|-----------------------|
    | 1    | 1   | 1          | Compare 5 > 1 → shift                       | [1, 5, 6, 2, 4, 3]    |
    | 2    | 2   | 6          | Compare 5 < 6 → no shift                    | [1, 5, 6, 2, 4, 3]    |
    | 3    | 3   | 2          | 6 > 2 → shift, 5 > 2 → shift                | [1, 2, 5, 6, 4, 3]    |
    | 4    | 4   | 4          | 6 > 4 → shift, 5 > 4 → shift                | [1, 2, 4, 5, 6, 3]    |
    | 5    | 5   | 3          | 6 > 3 → shift, 5 > 3 → shift, 4 > 3 → shift | [1, 2, 3, 4, 5, 6]    |
*/


/*
    ⚠️ Why prevElem >= 0 is necessary:

    Without it, suppose you're inserting the smallest element (like 1 into [5]), your loop would decrement prevElem to -1, and 
    then try to access arr[-1], which is undefined in JavaScript. This causes logical errors or unintended behavior.
*/


const insertionSort = (arr) => {
    const n = arr.length;

    for (let i = 1; i < n; i++) {
        let currElem = arr[i]; /* Pick current element */
        let prevElem = i - 1;  /* Look at elements before it. */

        while ((arr[prevElem] > currElem) && prevElem >= 0) {
            arr[prevElem + 1] = arr[prevElem]; /* Shift right */
            prevElem--;
        }

        arr[prevElem + 1] = currElem; /* Insert at correct position */
    }
    return arr;
};
console.log(insertionSort([5, 1, 6, 2, 4, 3])); /* Output: [ 1, 2, 3, 4, 5, 6 ] */


/*
    ⏱ Time Complexity: O(n²)
    🧠 Space Complexity: O(1)
*/

