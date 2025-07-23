/*
    Implement Stack using Two Queues     Leetcode Problem - 225
    <------------------------------->    <--------------------->

    Implement a last-in-first-out (LIFO) stack using only two queues. The implemented stack should support all the 
    functions of a normal stack (push, top, pop, and empty).

    Implement the MyStack class:

        - void push(int x) Pushes element x to the top of the stack.
        - int pop() Removes the element on the top of the stack and returns it.
        - int top() Returns the element on the top of the stack.
        - boolean empty() Returns true if the stack is empty, false otherwise.
    
    Notes:

        - You must use only standard operations of a queue, which means that only push to back, peek/pop from front,
          size and is empty operations are valid.

        - Depending on your language, the queue may not be supported natively. You may simulate a queue using a list or
          deque (double-ended queue) as long as you use only a queue's standard operations.
 

    Example 1:

        Input: ["MyStack", "push", "push", "top", "pop", "empty"]

               [[], [1], [2], [], [], []]

        Output: [null, null, null, 2, 2, false]

        Explanation:-

            MyStack myStack = new MyStack();
            myStack.push(1);
            myStack.push(2);
            myStack.top();  --> return 2
            myStack.pop();  --> return 2
            myStack.empty();  --> return False
*/



/*
    Dry Run
        
        Input:

            Operations:
            
            - push(2)
            - push(1)
            - push(3)
            - top()
            - pop()
            - top()
            - empty()
    
    State Transitions:

        After push(1):
            q1 = [1]
            q2 = []

        After push(2):
            q1 = [1, 2]
            q2 = []

        After push(3):
            q1 = [1, 2, 3]
            q2 = []


    top():

        Move q1 → q2 (except last):
        q2 = [1, 2]
        q1 = [3]

        Peek front = 3, push it to q2
            q2 = [1, 2, 3]

        Swap q1 and q2
            q1 = [1, 2, 3]
            q2 = []

        → Returns: 3


    pop():

        Move q1 → q2 (except last):
            q2 = [1, 2]
            q1 = [3]

        Remove last from q1: 3

        Swap q1 and q2
            q1 = [1, 2]
            q2 = []

        → Returns: 3


    top():

        Move q1 → q2 (except last):
            q2 = [1]
            q1 = [2]

        Peek front = 2, push it to q2
            q2 = [1, 2]
        
        Swap q1 and q2
            q1 = [1, 2]
            q2 = []
        → Returns: 2

    empty():

        q1 = [1, 2] → Not empty
        → Returns: false
    
    Final State: q1 = [1, 2], Stack (top to bottom): [2, 1]
*/

/*
    Approach: 

    1. Push --> enqueue into q1 (add)

    2. Pop --> dequeue (n - 1) elements add to q2, dequeue return last element, exchange q1 <---> q2.

    3. Top --> dequeue (n - 1) elements from q1 push to q2 return last element add that also to q2 and q1 <---> q2 exchange.

    4. Empty --> Size of q1 == 0 return false else true
*/

var MyStack = function() {
    this.q1 = [];
    this.q2 = [];
};

MyStack.prototype.push = function(x) {
    this.q1.push(x);
};

MyStack.prototype.pop = function() {
    let n = this.q1.length;
    for (let i = 0; i < n - 1; i++) {
        this.q2.push(this.q1.shift());
    }

    let ans = this.q1.shift();
    let temp = this.q1;
    this.q1 = this.q2;
    this.q2 = temp;
    return ans;
};

MyStack.prototype.top = function() {
    let n = this.q1.length;
    for (let i = 0; i < n - 1; i++) {
        this.q2.push(this.q1.shift());
    }
    
    let front = this.q1[0];
    this.q2.push(this.q1.shift());
    let temp = this.q1;
    this.q1 = this.q2;
    this.q2 = temp;
    return front;
};

MyStack.prototype.empty = function() {
    return this.q1.length === 0;
};

const commands = ["MyStack", "push", "push", "top", "pop", "empty"];
const values = [[], [1], [2], [], [], []];

let output = [];
let stack = null;

for (let i = 0; i < commands.length; i++) {
    const command = commands[i];
    const val = values[i];

    switch (command) {
        case "MyStack":
            stack = new MyStack();
            output.push(null);
            break;
        case "push":
            stack.push(val[0]);
            output.push(null);
            break;
        case "top":
            output.push(stack.top());
            break;
        case "pop":
            output.push(stack.pop());
            break;
        case "empty":
            output.push(stack.empty());
            break;
    }
};

console.log("Output:", output); // Output: [ null, null, null, 2, 2, false ]





/*<--------------------------------------- Implement Stack using Two Queues --------------------------------------->*/

const MyStack = function() {
    this.queue = [];
};

MyStack.prototype.push = function() {
    this.queue.push(x);
};

MyStack.prototype.pop = function() {
    let n = this.queue.length;

    for (let i = 0; i < n - 1; i++) {
        this.queue.push(this.queue.shift());
    }

    return this.queue.shift();
};

MyStack.prototype.top = function() {
    let n = this.queue.length;

    for (let i = 0; i < n - 1; i++) {
        this.queue.push(this.queue.shift());
    }

    let front = this.queue[0];
    this.queue.push(this.queue.shift());

    return front;
};

MyStack.prototype.empty = function() {
    return this.queue.length === 0;
};