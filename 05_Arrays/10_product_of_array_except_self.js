/*
    Product of Array Except Self   Leetcode Problem - 238
    <-------------------------->   <-------------------->

    Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements 
    of nums except nums[i].

    The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

    You must write an algorithm that runs in O(n) time and without using the division operation.

    Example 1:

        Input: nums = [1, 2, 3, 4]
        Output: [24, 12, 8, 6]

    Example 2:

        Input: nums = [-1, 1, 0, -3, 3]
        Output: [0, 0, 9, 0, 0]
*/

/*<----------------------------------------------- Brute Force Approach ----------------------------------------------->*/

/*
    output[i] = product of all elements except nums[i]

    🤔 How to Think

    The key observation is:

        > At index i, the result is:
        > product of all elements before i * product of all elements after i

    ✳️ Prefix:
        
        - Running product from the left up to (but not including) index i.

    ✳️ Suffix:

        - Running product from the right up to (but not including) index i.

    So you can:

    1. Do a left-to-right pass: build prefix product.
    2. Do a right-to-left pass: multiply suffix product into result.

    
    🛠️ Input: [1, 2, 3, 4]

    ✅ First pass — prefix product:

        - Initialize prefix = 1
        - Fill the output with product of elements before each index

        | i |  nums[i] | prefix | output[i]  |
        |---|----------|--------|------------|
        | 0 | 1        | 1      | 1          |
        | 1 | 2        | 1      | 1          |
        | 2 | 3        | 2      | 2          |
        | 3 | 4        | 6      | 6          |

        Now output = [1, 1, 2, 6]

    ✅ Second pass — suffix product:

        - Initialize suffix = 1
        - Go right-to-left, multiplying the running product of elements after index

        | i | nums[i]  | suffix | output[i]  |
        |---|----------|--------|------------|
        | 3 | 4        | 1      | 6          |
        | 2 | 3        | 4      | 8          |
        | 1 | 2        | 12     | 12         |
        | 0 | 1        | 24     | 24         |

    Final output: [24, 12, 8, 6]
*/

const productExceptSelf = (arr) => {
    const n = arr.length;
    const result = [];

    for (let i = 0; i < n; i++) {
        let product = 1;
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                product *= arr[j];
            }
        }
        result.push(product);
    }

    return result;
};
console.log(productExceptSelf([1, 2, 3, 4])); // Output: [24, 12, 8, 6]


/*
    🔸 Time Complexity: O(n²)
    🔸 Space Complexity: O(n), due to the result array only.
*/




/*<--------------------------------------------- Using Prifix and Suffix --------------------------------------------->*/

const ProductExceptSelf = (arr) => {
    let n = arr.length;
    let output = new Array(n).fill(1);

    /* Step 1: Prefix product pass (left to right) */
    let prefix = 1;
    for (let i = 0; i < arr.length; i++) {
        output[i] = prefix;
        prefix = prefix * arr[i];
    }

    /* Step 2: Suffix product pass (right to left) */
    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
        output[i] = output[i] * suffix;
        suffix = suffix * arr[i];
    }

    return output;
};
console.log(ProductExceptSelf([1, 2, 3, 4]));
console.log(ProductExceptSelf([-1, 1, 0, -3, 3]));

/*
    🔸 Time Complexity: O(n)
    🔸 Space Complexity (Auxiliary): O(1) One output array of length n → O(n) (required for result)
        
    Two scalar variables: prefix and suffix → O(1)

    Space Complexity (Total): O(n)
*/