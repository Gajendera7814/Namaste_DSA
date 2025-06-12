/*
    Fibonacci series - Fibonacci series is a sequence of numbers where each number is the sum of the two preceding ones.

    0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...
*/

const fibonacci = (n) => {
    let a = 0, b = 1;
    const series = [a];

    for (let i = 1; i < n; i++) {
        series.push(b);
        [a, b] = [b, a + b]; // Swap and update
    }

    return series;
};
console.log(fibonacci(10)); // Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
