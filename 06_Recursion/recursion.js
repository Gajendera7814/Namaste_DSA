/*
    Recursion - Function calls itself to solve smaller versions of the same problem.

    Two Parts of Recursion:-

    1. Base Case - Stop condition (when to stop calling itself)

    2. Recursive Case - Part where function calls itself.
*/

/*
    Real Life Examples :-
    ---------------------

    1. Queue of people
    2. Comment Threads
    3. Organisational Hierarchies
*/

/*
    Recursion is a technique where a function calls itself to solve a problem by breaking it down into smaller sub-problems.

    Base Condition :-

    Every function call in recursion is stored in the call stack. If the recursion is too deep or has no base condition, 
    the call stack keeps growing until memory is exhausted, causing a stack overflow error.

    A base condition is essential in recursion. It stops the recursion when a certain condition is met. Without it, 
    recursion goes infinite and causes a stack overflow.

    if (num === 0) return;
*/


/* 1. Print n to 1 (In decreasing order) */

function printDecreasing(n) {
    if (n < 1) return;

    console.log(n);
    printDecreasing(--n);
};
printDecreasing(5);

/*
    Output:
    5
    4
    3
    2
    1
*/


/* 2. Print 1 to n (In increasing order) */

function printIncreasing(x) {
    let n = 5;
    if (x > n) return;

    console.log(x);
    printIncreasing(++x);
};
printIncreasing(1);

/*
    Output:
    1
    2
    3
    4
    5
*/


/*
    Common Mistakes
    <------------->

    1. Missing Base Case - Stack Overflow
    2. Not Simplyfying the input - never reaches base case
    3. Too deep recursion - large inputs
    4. Keeping in mind the time complexity. 
*/


/*
    When to use recursion
    <-------------------->

    1. Problem can be broken into sub problems
    2. Trees and Graphs
    3. Backtracking, DP, Divide & Conquer
*/