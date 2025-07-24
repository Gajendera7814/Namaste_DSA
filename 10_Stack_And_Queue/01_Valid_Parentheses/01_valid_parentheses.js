/*
    Valid Parentheses     Leetcode Problem - 20
    <--------------->     <-------------------->

    Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

    An input string is valid if:

        1. Open brackets must be closed by the same type of brackets.
        2. Open brackets must be closed in the correct order.
        3. Every close bracket has a corresponding open bracket of the same type.
    

    Example 1:

        Input: s = "()",  Output: true

    Example 2:

        Input: s = "()[]{}",  Output: true

    Example 3:

        Input: s = "(]",  Output: false

    Example 4:

        Input: s = "([])",  Output: true

    Example 5:

        Input: s = "([)]",  Output: false
*/


/*<--------------------------------------------------- Using Stack --------------------------------------------------->*/

/*
    🧪 Input: "[{}()([]){([])}]"


    🧾 Dry Run Table:

        |   i | str[i] |       Action        |  Stack (after)   |
        |-----|--------|---------------------|------------------|
        | 0   |   [    | Push to stack       |      [           |
        | 1   |   {    | Push to stack       |      [ {         |
        | 2   |   }    | Pop {, matches }    |      [           |
        | 3   |   (    | Push to stack       |      [ (         |
        | 4   |   )    | Pop (, matches )    |      [           |
        | 5   |   (    | Push to stack       |      [ (         |
        | 6   |   [    | Push to stack       |      [ ( [       |
        | 7   |   ]    | Pop [, matches ]    |      [ (         |
        | 8   |   )    | Pop (, matches )    |      [           |
        | 9   |   {    | Push to stack       |      [ {         |
        | 10  |   (    | Push to stack       |      [ { (       |
        | 11  |   [    | Push to stack       |      [ { ( [     |
        | 12  |   ]    | Pop [, matches ]    |      [ { (       |
        | 13  |   )    | Pop (, matches )    |      [ {         |
        | 14  |   }    | Pop {, matches }    |      [           |
        | 15  |   ]    | Pop [, matches ]    |      [] (empty)  |


    ✅ Final State:

        Stack is empty → All brackets matched correctly.

    🟢 Output: true
*/

const isValid = (str) => {
    let stack = [];

    for (let i = 0; i < str.length; i++) {
        if (str[i] === "{" || str[i] === "[" || str[i] === "(") {
            stack.push(str[i]);
        } else {
            let top = stack.pop();
            if (!top || 
                (top === "[" && str[i] !== "]") || 
                (top === "{" && str[i] !== "}") || 
                (top === "(" && str[i] !== ")")) {
                return false;
            }
        }
    }

    return stack.length === 0;
};
console.log(isValid("([)]"));   // Output: false
console.log(isValid("()[]{}")); // Output: true
console.log(isValid("[{}()([]){([])}]")); // Output: true

/*
    ⏱️ Time Complexity: O(n), Where n is the length of the string str.

        - Each character is processed once in a loop: O(n)
        - Each opening bracket is pushed onto the stack → O(1) per push
        - Each closing bracket results in one pop → O(1) per pop
        - Comparisons/checks are constant time

        So, the function does one linear pass through the string:

        > ✅ Total time complexity: O(n)


    🧠 Space Complexity: O(n)

        - In the worst case, all characters are opening brackets (e.g. "(({{[[")

            → They all get pushed onto the stack → stack size = O(n)

        > ✅ Total space complexity: O(n)
*/





/*<----------------------------------------------- Using Stack and Map ----------------------------------------------->*/

/*
    🧪 Input: "[{}()([]){([])}]"


    🧾 Dry Run Table:

        |  i  | str[i] |          Action             |  Stack (after)  |
        |-----|--------|-----------------------------|-----------------|
        | 0   |   [    | Opening → push              | [               |
        | 1   |   {    | Opening → push              | [ {             |
        | 2   |   }    | Closing → matches { → pop   | [               |
        | 3   |   (    | Opening → push              | [ (             |
        | 4   |   )    | Closing → matches ( → pop   | [               |
        | 5   |   (    | Opening → push              | [ (             |
        | 6   |   [    | Opening → push              | [ ( [           |
        | 7   |   ]    | Closing → matches [ → pop   | [ (             |
        | 8   |   )    | Closing → matches ( → pop   | [               |
        | 9   |   {    | Opening → push              | [ {             |
        | 10  |   (    | Opening → push              | [ { (           |
        | 11  |   [    | Opening → push              | [ { ( [         |
        | 12  |   ]    | Closing → matches [ → pop   | [ { (           |
        | 13  |   )    | Closing → matches ( → pop   | [ {             |
        | 14  |   }    | Closing → matches { → pop   | [               |
        | 15  |   ]    | Closing → matches [ → pop   | [] (empty)      |


    ✅ Final Result:

        Stack is empty after processing → all parentheses/brackets matched.

    🟢 Output: true
*/

const isValidParentheses = (str) => {
    let stack = [];

    let map = {
        "{" : "}",
        "[" : "]",
        "(" : ")"
    };

    for (let i = 0; i < str.length; i++) {
        if (map[str[i]]) {
            stack.push(str[i]);
        } else {
            let top = stack.pop();

            if (!top || str[i] !== map[top]) {
                return false;
            }
        }
    }

    return stack.length === 0;
};
console.log(isValidParentheses("(]")); // Output: false
console.log(isValidParentheses("[{}()([]){([])}]")); // Output: true

/*
    ⏱️ Time Complexity: O(n)

        - The loop runs once over the entire input string → O(n)

        - Each character is either:

            - pushed to the stack (if opening bracket)
            - popped from the stack and checked (if closing bracket)

        - Each character is handled at most once for push, once for pop

        ✅ Total time complexity = O(n), where n is the length of str.


    🧠 Space Complexity: O(n)

        - In the worst case, the string contains only opening brackets, e.g. "(({{[[" → all are pushed
        - Stack size can grow up to n elements

        ✅ Total space complexity = O(n)
*/