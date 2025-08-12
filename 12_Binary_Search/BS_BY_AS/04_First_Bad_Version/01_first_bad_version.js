/*
    First Bad Version      Leetcode Problem - 278
    <---------------->     <--------------------->

    You are a product manager and currently leading a team to develop a new product. Unfortunately, the latest version 
    of your product fails the quality check. Since each version is developed based on the previous version, all the 
    versions after a bad version are also bad.

    Suppose you have n versions [1, 2, ..., n] and you want to find out the first bad one, which causes all the 
    following ones to be bad.

    You are given an API bool isBadVersion(version) which returns whether version is bad. Implement a function to find
    the first bad version. You should minimize the number of calls to the API.


    Example 1:

        Input: n = 5,  bad = 4,  Output: 4

        Explanation:

            call isBadVersion(3) -> false
            call isBadVersion(5) -> true
            call isBadVersion(4) -> true
            
            Then 4 is the first bad version.

    Example 2:

        Input: n = 1,  bad = 1,  Output: 1
*/

/*
    Steps :-

    - Initialize pointers: l = 1 and r = n.
    
    - While l < r:
        
        Compute mid: m = l + floor((r - l) / 2).
    
    - If isBadVersion(m) is false → move right (l = m + 1).
    
    - Else (true) → move left or stay (r = m).
    
    - Loop ends when l == r, which is the first bad version.
    
    - Return r.
*/

/*
    We have: firstBad = 4, n = 10

    🔁 Step 1 – Function setup

        findFirstBadVersion is returned by solution(isBadVersion).

        🔸 Call: findFirstBadVersion(10)


    🔁 Step 2 – Initial values

        left = 1
        right = 10


    🔁 Step 3 – First loop iteration

        mid = 1 + Math.floor((10 - 1) / 2)
        mid = 1 + Math.floor(9 / 2)
        mid = 1 + 4
        mid = 5

        🔸 Check: isBadVersion(5) → 5 >= 4 → true
        → Bad version found, so: right = mid = 5


    🔁 Step 4 – Second loop iteration

        left = 1
        right = 5
        mid = 1 + Math.floor((5 - 1) / 2)
        mid = 1 + Math.floor(4 / 2)
        mid = 1 + 2
        mid = 3

        🔸 Check: isBadVersion(3) → 3 >= 4 → false
        → Good version, so: left = mid + 1 = 4


    🔁 Step 5 – Third loop iteration

        left = 4
        right = 5
        mid = 4 + Math.floor((5 - 4) / 2)
        mid = 4 + Math.floor(1 / 2)
        mid = 4 + 0
        mid = 4

        🔸 Check: isBadVersion(4) → 4 >= 4 → true
        → Bad version, so: right = mid = 4


    🔁 Step 6 – Loop exit

        Now: left = 4, right = 4

        🔸 Condition left < right is false, so exit loop.


    🔁 Step 7 – Return

        Return right → 4

    ✅ Output: 4
*/

const isBadVersion = (version) => {
    const firstBad = 4;
    return version >= firstBad;
};

const solution = (isBadVersion) => {
    return (n) => {
        let left = 1;
        let right = n;

        while (left < right) {
            let mid = left + Math.floor((right - left) / 2);
            if (!isBadVersion(mid)) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return right;
    };
};
const findFirstBadVersion = solution(isBadVersion);
console.log(findFirstBadVersion(10)); // Output: 4

/*
    ⏱️ Time Complexity

        - We are doing a binary search on versions from 1 to n.

        - In each iteration, we halve the search space: n → n/2 → n/4 → ... → 1
    
        🔁 The number of iterations = log₂(n).

        🔸 Calling isBadVersion(mid) is O(1) each time.

        🔸 So: Time Complexity = O(log n)
    
    🧠 Space Complexity = O(1)

        - Only a few variables are stored (left, right, mid) → constant space.
        - No recursion, no extra data structures.
*/