/*
    Remove Outermost Parentheses      Leetcode Problem - 1021
    <-------------------------->      <--------------------->

    A valid parentheses string is either empty "", "(" + A + ")", or A + B, where A and B are valid parentheses strings,
    and + represents string concatenation.

    - For example, "", "()", "(())()", and "(()(()))" are all valid parentheses strings.
        
        - A valid parentheses string s is primitive if it is nonempty, and there does not exist a way to split 
          it into s = A + B, with A and B nonempty valid parentheses strings.

        - Given a valid parentheses string s, consider its primitive decomposition: s = P1 + P2 + ... + Pk, 
          where Pi are primitive valid parentheses strings.

        - Return s after removing the outermost parentheses of every primitive string in the primitive decomposition of s.

    
    Example 1:

        Input: s = "(()())(())",  Output: "()()()"

        Explanation: The input string is "(()())(())", with primitive decomposition "(()())" + "(())".
        After removing outer parentheses of each part, this is "()()" + "()" = "()()()".

    Example 2:

        Input: s = "(()())(())(()(()))",  Output: "()()()()(())"

        Explanation: The input string is "(()())(())(()(()))", with primitive decomposition "(()())" + "(())" + "(()(()))".
        After removing outer parentheses of each part, this is "()()" + "()" + "()(())" = "()()()()(())".

    Example 3:

        Input: s = "()()",  Output: ""

        Explanation: The input string is "()()", with primitive decomposition "()" + "()".
        After removing outer parentheses of each part, this is "" + "" = "".
 
*/

/*<------------------------------------ Remove Outermost Parentheses - with Stack ------------------------------------>*/

/*
    Approach:-

    Initialize:

        - stack to track open parentheses.
        - ans to build the final string without outer parentheses.

    Loop through the string:
        - If character is '('
        - Push to stack.
        - Add to ans only if stack size > 1 (not outermost).
        - If character is ')'
        - Add to ans only if stack size > 1 (not outermost).
        - Pop from stack.
        - Return the final ansstring.
*/

/*
    🔁 Input: s = "(()())(())(()(()))" 
    

    🔁 Initialize: stack = [] ans = ""

        🟨 i = 0 → s[0] = "("
            → stack.push("(") → stack = ["("]
            → stack.length = 1 → Do NOT add to ans


        🟨 i = 1 → s[1] = "("
            → stack.push("(") → stack = ["(", "("]
            → stack.length = 2 → ans += "(" → ans = "("


        🟨 i = 2 → s[2] = ")"
            → stack.length = 2 → ans += ")" → ans = "()"
            → stack.pop() → stack = ["("]


        🟨 i = 3 → s[3] = ")"
            → stack.length = 1 → Do NOT add to ans
            → stack.pop() → stack = []


        🟨 i = 4 → s[4] = "("
            → stack.push("(") → stack = ["("]
            → stack.length = 1 → Do NOT add to ans


        🟨 i = 5 → s[5] = "("
            → stack.push("(") → stack = ["(", "("]
            → stack.length = 2 → ans += "(" → ans = "()("


        🟨 i = 6 → s[6] = ")"
            → stack.length = 2 → ans += ")" → ans = "()()"
            → stack.pop() → stack = ["("]


        🟨 i = 7 → s[7] = ")"
            → stack.length = 1 → Do NOT add to ans
            → stack.pop() → stack = []


        🟨 i = 8 → s[8] = "("
            → stack.push("(") → stack = ["("]
            → stack.length = 1 → Do NOT add to ans


        🟨 i = 9 → s[9] = "("
            → stack.push("(") → stack = ["(", "("]
            → stack.length = 2 → ans += "(" → ans = "()()("


        🟨 i = 10 → s[10] = ")"
            → stack.length = 2 → ans += ")" → ans = "()()"
            → stack.pop() → stack = ["("]


        🟨 i = 11 → s[11] = "("

            → stack.push("(") → stack = ["(", "("]
            → stack.length = 2 → ans += "(" → ans = "()()()("


        🟨 i = 12 → s[12] = "("
        
            → stack.push("(") → stack = ["(", "(", "("]
            → stack.length = 3 → ans += "(" → ans = "()()()(("


        🟨 i = 13 → s[13] = ")"

            → stack.length = 3 → ans += ")" → ans = "()()()(()"
            → stack.pop() → stack = ["(", "("]


        🟨 i = 14 → s[14] = ")"
            → stack.length = 2 → ans += ")" → ans = "()()()(())"
            → stack.pop() → stack = ["("]


        🟨 i = 15 → s[15] = ")"
            → stack.length = 1 → Do NOT add to ans
            → stack.pop() → stack = []
        
        Final Output: ()()()(())

    Final State: stack = [], ans = "()()()(())"
*/

const removeOuterParentheses = (str) => {
    let stack = [];
    let ans = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] === "(") {
            stack.push(str[i]);

            if (stack.length > 1) {
                ans = ans + str[i];
            }
        } else {
            if (stack.length > 1) {
                ans = ans + str[i];
            }

            stack.pop();
        }
    }

    return ans;
};
console.log(removeOuterParentheses("(()())(())(()(()))"));

/*
    ✅ Time Complexity

        - The loop runs once for each character in the input string.
        - All operations inside the loop (like stack.push, stack.pop, string concatenation) are constant time per iteration.

    🔸 However, string concatenation using ans = ans + str[i] creates a new string each time → this can make the worst-case 
       cost O(n²) in JavaScript due to string immutability.

    ✅ Final Time Complexity:

        Average: O(n)
        Worst-case: O(n²) (due to string concatenation inside loop)


    🧠 Space Complexity: O(n) (due to the stack and output)

        - The stack holds at most n elements → O(n)
        - The ans string (or array) stores the final result, which could be up to n in size → O(n)
*/





/*<---------------------------------- Remove Outermost Parentheses - without Stack ---------------------------------->*/

/*
    ✅ Input: "(()())(())"

    🧠 Logic:

        level = -1 is used to track nesting level.
        For each '(': Increase level, add to ans if level ≥ 1.
        For each ')': Add to ans if level ≥ 1, then decrease level.


    🧾 Dry Run Table

        | i | str[i] | Action           | level (before) | level (after) |  Append to ans?  | ans        |
        |---|--------|------------------|----------------|---------------|------------------|------------|
        | 0 |  (     | level++          | -1             | 0             | ❌ No           |   ""       |
        | 1 |  (     | level++          | 0              | 1             | ✅ Yes (()      |   "("      |
        | 2 |  )     | append + level-- | 1              | 0             | ✅ Yes ())      |   "()"     |
        | 3 |  (     | level++          | 0              | 1             | ✅ Yes (()      |   "()("    |
        | 4 |  )     | append + level-- | 1              | 0             | ✅ Yes ())      |   "()()"   |
        | 5 |  )     | append + level-- | 0              | -1            | ❌ No           |   "()()"   |
        | 6 |  (     | level++          | -1             | 0             | ❌ No           |   "()()"   |
        | 7 |  (     | level++          | 0              | 1             | ✅ Yes (()      |   "()()("  |
        | 8 |  )     | append + level-- | 1              | 0             | ✅ Yes ())      |   "()()()" |
        | 9 |  )     | append + level-- | 0              | -1            | ❌ No           |   "()()()" |

    ✅ Final Output: "()()()"
*/

const removeOuterParenthese = (str) => {
    let level = -1;
    let ans = "";
    for (let i = 0; i < str.length; i++) {
        if (str[i] === "(") {
            level++;
            ans += (level ? str[i] : "");
        } else {
            ans += (level ? str[i] : "");
            level--;
        }
    }
    return ans;
};
console.log(removeOuterParenthese("()()"));
console.log(removeOuterParenthese("(()())(())"));

/*
    ✅ Time Complexity

        - The loop runs once for every character in the string → O(n).
        - Inside the loop:

            - level++ / level--: constant time.
            - String concatenation: ans += str[i] creates a new string in JavaScript since strings are immutable.

        🔸 So although each concatenation is O(k) where k is current length of ans, the worst-case total cost of repeated += can become O(n²).

        ✅ To maintain O(n) time, prefer using:


        🟩 Final Time Complexity: O(n²) worst-case with +=
        ✅ O(n) if you use an array with .join("")


    ✅ Space Complexity

    ans: Stores a substring of size ≤ n → O(n)
    level: Just an integer → O(1)
    No auxiliary data structures used.

    🟩 Final Space Complexity: O(n)

*/