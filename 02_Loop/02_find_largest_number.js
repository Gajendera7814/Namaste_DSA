/*
    Create a function that returns the largest number from a given array.

    Input: [9, 4, 1, 10, 23, 67, 5], Output: 67
*/

function findLargest(arr) {
    let largest = -Infinity;
    for(let i = 0; i < arr.length; i++){
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
};
console.log(findLargest([9, 4, 1, 10, 23, 67, 5]));