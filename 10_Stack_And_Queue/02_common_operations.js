/*
    Common Operations → Stack

    Push: Add an element to the top of the stack
    Pop: Remove the top-most element from the stack
    Peek/Top: View the top-most element without removing it
*/

const stack = [];
stack.push(1);
stack.push(2);
stack.push(3);
stack.push(4);
stack.push(5);

console.log(stack); // Output: [ 1, 2, 3, 4, 5 ]

const topValue = stack[stack.length -1]; // Output: 5
console.log(topValue);

stack.pop(); // A stack is LIFO (Last In, First Out), so the element that goes in last will come out first. In this case, 5 will be removed.
stack.pop(); // A stack is LIFO (Last In, First Out), so the element that goes in last will come out first. In this case, 4 will be removed.

console.log(stack); // Output: [1, 2, 3]

// Invalid: stack[3] – violates stack discipline
// It works fine because it's treated as an array, but this is invalid in the context of a stack.
// Always use push, pop, and peek for proper stack usage.




/*
    Queue: A Queue is a FIFO (First-In-First-Out) data structure where the first element added is the first to be removed.

    Common Operations → Queue

        Enqueue: Add an element to the end of the queue
        Dequeue: Remove the element from the front of the queue
        Peek/Front: View the front element without removing it
*/

let queue = [];

// Enqueue
queue.push(1);
queue.push(2);
queue.push(3);
queue.push(4);
console.log(queue); // Output: [1, 2, 3, 4]

// Dequeue: Remove from front of the Queue
queue.shift(); // Removes 1

// Peek: Get first element of queue.
let front = queue[0];
console.log(front); // Output: 2

console.log(queue); // Output: [ 2, 3, 4 ]


// Invalid Syntax:
queue.pop(); // This works because it's an array method, but it removes from the end and breaks queue logic.
// Queue should only remove from the front.