/*
    1. Write a function that searches for an element in an array and returns the index. if the element is not present 
       then just ruturn -1;

       Input: [4, 2, 0, 10, 8, 30], elem = 10, Output: 3
*/

function searchElement(arr, elem) {
    if(arr.length === 0) return arr;

    for(let i = 0; i < arr.length; i++) {
        if(arr[i] === elem) {
            return i;
        }
    }
    return -1;
};
console.log(searchElement([], 10));




/*
    2. Create a function that counts how many negative numbers are present in a given array.

    Input: [2, -9, 17, 0, 1, -10, -1, 8],  Output: 3
*/

function countNegative(arr) {
    let count = 0;
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] < 0) {
            count++;
        }
    }
    return count;
};
console.log(countNegative([2, -9, 17, 0, 1, -10, -1, 8]));

