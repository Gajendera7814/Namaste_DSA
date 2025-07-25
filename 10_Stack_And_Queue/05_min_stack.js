/*
    Min Stack    Leetcode Problem - 155
    <------->    <--------------------->

    Problem Statement: Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.

    Implement the MinStack class:

        - MinStack()initializes the stack object.
        - void push(int val)pushes the element val onto the stack.
        - void pop()removes the element on the top of the stack.
        - int top()gets the top element of the stack.
        - int getMin()retrieves the minimum element in the stack.

    You must implement a solution with O(1) time complexity for each function.


    Example 1:

        Input:

            ["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"]
            [[], [-2], [0], [-3], [], [], [], []]

        Output:[null, null, null, null, -3, null, 0, -2]


    Explanation :-

        MinStack minStack = new MinStack();
        minStack.push(-2);
        minStack.push(0);
        minStack.push(-3);
        minStack.getMin(); → return -3
        minStack.pop();
        minStack.top();    → return 0
        minStack.getMin(); → return -2
*/

/*
    Approach: Initialize stack, Use an array s to store pairs [value, currentMin].

    - push(val)
    - If stack is empty, push [val, val].
    - Else, push [val, min(val, top’s min)].
    - pop(): Remove the top element using pop().
    - top(): Return the top value: s[s.length - 1][0].
    - getMin(): Return the current minimum: s[s.length - 1][1].
*/

/*
    🔢 Input:

        Operations: push(3) push(5) push(2) push(1) getMin() pop() getMin() top() 

    🔢 State Transitions:

        🔄 After push(3): s = [[3, 3]]
            After push(5): min(5, 3) = 3 → push [5, 3]

            s = [[3, 3], [5, 3]]

        🔄 After push(2): min(2, 3) = 2 → push [2, 2]

            s = [[3, 3], [5, 3], [2, 2]]

        🔄 After push(1): min(1, 2) = 1 → push [1, 1]

            s = [[3, 3], [5, 3], [2, 2], [1, 1]]

        🔄 getMin(): Top element = [1, 1] → min = 1


        🔄 pop(): Remove top element → [1, 1]

            s = [[3, 3], [5, 3], [2, 2]]

        🔄 getMin(): Top element = [2, 2] → min = 2

        🔄 top(): Top element = [2, 2] → value = 2

    Final State: s = [[3, 3], [5, 3], [2, 2]] (top to bottom: last element is top)
*/

var MinStack = function() {
    this.s = [];
};

MinStack.prototype.push = function(val) {
    if(this.s.length === 0){
        this.s.push([val, val]);
    } else {
        let minVal = Math.min(val, this.s[this.s.length - 1][1]);
        this.s.push([val, minVal]);
    }
};

MinStack.prototype.pop = function() {
    this.s.pop();
};

MinStack.prototype.top = function() {
    return this.s[this.s.length-1][0];
};

MinStack.prototype.getMin = function() {
    return this.s[this.s.length-1][1];
};

let minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
console.log(minStack.getMin()); // → return -3
minStack.pop();
console.log(minStack.top());    // → return 0
console.log(minStack.getMin()); // → return -2

/*
    🔁 Methods Breakdown

        1. push(val)

            Time: Math.min() compares two values → O(1)
            Space:

                - Each push adds an array [val, minVal] → takes O(1) extra space per push
                - Total space grows linearly with number of elements → O(n)

        2. pop()

            Time: Removes the last element from the array → O(1)
            Space: Frees 1 element → O(1)

        3. top()

            Time: Accessing last element → O(1)
            Space: No extra space used → O(0)

        4. getMin()

            Time: Accessing last element’s min → O(1)
            Space: No extra space used → O(0)


    ✅ Final Complexity

        | Operation | Time Complexity | Space Complexity |
        |-----------|-----------------|------------------|
        | push(val) | O(1)            | O(n) (overall)   |
        | pop()     | O(1)            | O(1)             |
        | top()     | O(1)            | O(0)             |
        | getMin()  | O(1)            | O(0)             |

    - Total space: O(n), where n is the number of elements pushed
    - All operations are constant time (O(1)), which makes this an optimal MinStack implementation.
*/