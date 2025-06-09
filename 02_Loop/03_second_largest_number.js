/*
    Find the Second Largest Number in an Array.

    Input: [0, 3, 5, 2, 7, 9], Output: 7

    Input: [4, 4, 4, 4], Output: "No second largest found"

    Input: [5], Output: "Array should have at least two numbers"

    Input: [10, 20], Output: 10
*/

function findSecondLargest(arr) {
    if(arr.length < 2) return "Array should have at least two numbers";

    let firstLargest = -Infinity;
    let secondLargest = -Infinity;

    for(let i = 0; i < arr.length; i++){
        if (arr[i] > firstLargest) {
            secondLargest = firstLargest;
            firstLargest = arr[i];
        } else if(arr[i] > secondLargest && arr[i] != firstLargest) {
            secondLargest = arr[i];
        }
    }
    return secondLargest === -Infinity ? "No second largest found" : secondLargest;
};
console.log(findSecondLargest([0, 3, 5, 2, 7, 9]));
console.log(findSecondLargest([4, 4, 4, 4]));
console.log(findSecondLargest([5]));
console.log(findSecondLargest([10, 20]));

/*
    arr[i] != firstLargest to avoid duplicates of the maximum number being mistakenly treated as the second largest. 
    It ensures the result is distinct and accurate.
*/


/* 
    Some corner cases -
    1. Array is empty
    2. Array has negative numbers
    3. Array has duplicates
    4. Array has infinite numbers
*/
