/*
    📌 What is Cyclic Sort?

    Cycle sort is an in-place sorting algorithm.

    Cycle sort is an in-place, unstable sorting algorithm that is particularly useful when sorting arrays containing elements 
    with a small range of values.


    cycle sort algorithm:

    1. Start with an unsorted array of n elements.

    2. Initialize a variable, cycleStart, to 0.

    3. For each element in the array, compare it with every other element to its right. If there are any elements that are 
       smaller than the current element, increment cycleStart.

    4. If cycleStart is still 0 after comparing the first element with all other elements, move to the next element and repeat step 3.

    5. Once a smaller element is found, swap the current element with the first element in its cycle. The cycle is then continued 
       until the current element returns to its original position.


    Note - The Cyclic Sort algorithm is an in-place sorting algorithm particularly efficient for arrays containing distinct integers 
    within a specific, known range, typically from 1 to n (where n is the length of the array). 
*/

/*
    ✅ Initial Input: [3, 5, 2, 1, 4]
    

    ▶️ Iteration 1: index = 0

        arr[0] = 3 → should be at index 2
        arr[0] !== arr[2] → Swap index 0 and 2

        After Swap: [2, 5, 3, 1, 4]


    ▶️ Iteration 2: index = 0

        arr[0] = 2 → should be at index 1
        arr[0] !== arr[1] → Swap index 0 and 1

        After Swap: [5, 2, 3, 1, 4]

    
    ▶️ Iteration 3: index = 0

        arr[0] = 5 → should be at index 4
        arr[0] !== arr[4] → Swap index 0 and 4

        After Swap: [4, 2, 3, 1, 5]

    
    ▶️ Iteration 4: index = 0

        arr[0] = 4 → should be at index 3
        arr[0] !== arr[3] → Swap index 0 and 3

        After Swap: [1, 2, 3, 4, 5]

    
    ▶️ Iteration 5: index = 0

        arr[0] = 1 → correct index
        ✅ No swap → index++ → index = 1


    ▶️ Iteration 6: index = 1

        arr[1] = 2 → correct index
        ✅ No swap → index = 2


    ▶️ Iteration 7: index = 2

        arr[2] = 3 → correct index
        ✅ No swap → index = 3

    
    ▶️ Iteration 8: index = 3

        arr[3] = 4 → correct index
        ✅ No swap → index = 4

    
    ▶️ Iteration 9: index = 4

        arr[4] = 5 → correct index
        ✅ No swap → index = 5

    
    🛑 Loop Ends (index = 5)

    
    ✅ Final Sorted Array: [1, 2, 3, 4, 5]
*/

const cyclicSort = (arr) => {
    let index = 0;

    while (index < arr.length) {
        const correctIndex = arr[index] - 1;

        if (arr[index] !== arr[correctIndex]) {
            [arr[index], arr[correctIndex]] = [arr[correctIndex], arr[index]];
        } else {
            index++;
        }
    }

    return arr;
};

console.log(cyclicSort([3, 5, 2, 1, 4])); /* Output: [1, 2, 3, 4, 5] */


/*
    ⏱ Time Complexity: O(n), arrays containing elements from 1 to n, unsorted, with no duplicates.
    🧠 Space Complexity: O(1), It's an in-place sorting algorithm. -> No extra arrays or data structures are used.
*/