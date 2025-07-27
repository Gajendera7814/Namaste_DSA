/*
    Evaluate Reverse Polish Notation     Leetcode Problem - 150
    <------------------------------->    <--------------------->

    You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation.

    Evaluate the expression. Return an integer that represents the value of the expression.

    Note that:

    - The valid operators are '+', '-', '*', and '/'.
    - Each operand may be an integer or another expression.
    - The division between two integers always truncates toward zero.
    - There will not be any division by zero.
    - The input represents a valid arithmetic expression in a reverse polish notation.
    - The answer and all the intermediate calculations can be represented in a 32-bit integer.
 

    Example 1:

        Input: tokens = ["2", "1" ,"+", "3", "*"],  Output: 9
        Explanation: ((2 + 1) * 3) = 9

    Example 2:

        Input: tokens = ["4", "13", "5", "/", "+"],  Output: 6
        Explanation: (4 + (13 / 5)) = 6

    Example 3:

        Input: tokens = ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"],  Output: 22
        Explanation: ((10 * (6 / ((9 + 3) * -11))) + 17) + 5
        = ((10 * (6 / (12 * -11))) + 17) + 5
        = ((10 * (6 / -132)) + 17) + 5
        = ((10 * 0) + 17) + 5
        = (0 + 17) + 5
        = 17 + 5
        = 22
*/

/*
    Input: ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]


    🔄 Step-by-step Dry Run:

        | i  |  arr[i] | Operation                |           Stack          |
        |----|---------|--------------------------|--------------------------|
        | 0  | "10"    | Push number              | ["10"]                   |
        | 1  | "6"     | Push number              | ["10", "6"]              |
        | 2  | "9"     | Push number              | ["10", "6", "9"]         |
        | 3  | "3"     | Push number              | ["10", "6", "9", "3"]    |
        | 4  | "+"     | 9 + 3 = 12               | ["10", "6", "12"]        |
        | 5  | "-11"   | Push number              | ["10", "6", "12", "-11"] |
        | 6  | "*"     | 12 * -11 = -132          | ["10", "6", "-132"]      |
        | 7  | "/"     | 6 / -132 = 0 (truncated) | ["10", "0"]              |
        | 8  | "*"     | 10 * 0 = 0               | ["0"]                    |
        | 9  | "17"    | Push number              | ["0", "17"]              |
        | 10 | "+"     | 0 + 17 = 17              | ["17"]                   |
        | 11 | "5"     | Push number              | ["17", "5"]              |
        | 12 | "+"     | 17 + 5 = 22              | ["22"]                   |

    ✅ Final Output: Number(stack.pop()) => Number("22") => 22
    
    📌 Final Answer: 22
*/

/*
    Approach:
    
    - Initialize a stack to store operands.

    - Define operator functions using a map:
        - Each key (+, -, *, /) maps to a function that performs the respective operation on two numbers.

    - Loop through each token in the input array:
        If the token is an operator:
            - Pop the top two values from the stack.
            - Convert them to numbers and apply the operator function.
            - Push the result back to the stack
            
        If the token is a number:
            - Push it directly to the stack.

    - Return the final result by popping the last element from the stack and converting it to a number.
*/

const evalRPN = (arr) => {
    let stack = [];

    for (let i = 0; i < arr.length; i++) {
        if (["+", "-", "*", "/"].includes(arr[i])) {
            let a = stack.pop();
            let b = stack.pop();
            let ans = eval(`${b} ${arr[i]} ${a}`);
            stack.push(Math.trunc(ans));
        } else {
            stack.push(arr[i]);
        }
    }

    return Number(stack.pop());
};
console.log(evalRPN(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"])); // Output: 22

/*
    ⏱️ Time Complexity: O(n)

        - Where n is the number of tokens in the input array arr.
        
        - Each token (either a number or an operator) is processed once:

            Push: O(1)
            Pop: O(1)
            Operator check and evaluation: O(1)
        
        - So the entire loop runs in linear time.

    🧠 Space Complexity: O(n)

        - The stack holds intermediate results.
        - In the worst case, if all tokens are operands (e.g:- ["1", "2", "3", "4"]) all of them get pushed to the stack → uses O(n) space.
        - Each operator reduces the number of elements in the stack, but in worst-case analysis, we consider maximum possible usage.
*/





/*<----------------------------------------- Without using eval() Function ----------------------------------------->*/

/*
    Input: ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]
    
    🔧 Function Logic Recap:

        let map = {
            "+" : (a, b) => (b + a),
            "-" : (a, b) => (b - a),
            "*" : (a, b) => (b * a),
            "/" : (a, b) => Math.trunc(b / a)
        };

        - Each operator takes last two numbers from the stack, performs operation b op a (not a op b!), and pushes result back.
        

    🧮 Dry Run Table:

        | Step | Token | Action                   | Stack After Operation |
        | ---- | ----- | ------------------------ | --------------------- |
        | 1    | "10"  | Push                     | \[10]                 |
        | 2    | "6"   | Push                     | \[10, 6]              |
        | 3    | "9"   | Push                     | \[10, 6, 9]           |
        | 4    | "3"   | Push                     | \[10, 6, 9, 3]        |
        | 5    | "+"   | 9 + 3 = 12               | \[10, 6, 12]          |
        | 6    | "-11" | Push                     | \[10, 6, 12, -11]     |
        | 7    | "\*"  | 12 \* -11 = -132         | \[10, 6, -132]        |
        | 8    | "/"   | 6 / -132 = 0 (truncated) | \[10, 0]              |
        | 9    | "\*"  | 10 \* 0 = 0              | \[0]                  |
        | 10   | "17"  | Push                     | \[0, 17]              |
        | 11   | "+"   | 0 + 17 = 17              | \[17]                 |
        | 12   | "5"   | Push                     | \[17, 5]              |
        | 13   | "+"   | 17 + 5 = 22              | \[22]                 |

    Final Result: return Number(stack[0]);  => 22

    📌 Output: 22
*/

const evalRPNotation = (arr) => {
    let stack = [];

    let map = {
        "+" : (a, b) => (b + a),
        "-" : (a, b) => (b - a),
        "*" : (a, b) => (b * a),
        "/" : (a, b) => Math.trunc(b / a)
    };

    for (let i = 0; i < arr.length; i++) {
        if (map[arr[i]]) {
            let a = stack.pop();
            let b = stack.pop();
            let ans = map[arr[i]](Number(a), Number(b));
            stack.push(ans);
        } else {
            stack.push(arr[i]);
        }
    }

    return Number(stack[0]);
};
console.log(evalRPNotation(["4", "13", "5", "/", "+"])); // Output: 6

/*
    ⏱️ Time Complexity: O(n), Where n = arr.length

        - Each token (operand or operator) is processed once in a loop → O(n)
        - Stack operations (push/pop) → O(1)
        - Each operator function call (map[arr[i]](...)) → O(1)


    🧠 Space Complexity: O(n)

        - In the worst case (all elements are operands initially), all n values are pushed into the stack → O(n)
        - Operators reduce the stack size, but worst-case analysis considers the max space used
*/