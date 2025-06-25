/*
    12. Number Pattern Problem

                1
             1  2
          1  2  3
       1  2  3  4
    1  2  3  4  5
       1  2  3  4
          1  2  3
             1  2
                1

    Step - 1

        i        j

        0              4
        1           3  4
        2        2  3  4
        3     1  2  3  4
        4  0  1  2  3  4
        5     1  2  3  4
        6        2  3  4
        7           3  4
        8              4


    Step - 2

        i       k          j

        0       0       j >= 4
        1       1       j >= 3
        2       2       j >= 2
        3       3       j >= 1
        4       4       j >= 0
        5       3       j >= 1
        6       2       j >= 2
        7       1       j >= 3
        8       0       j >= 4

    Step - 3

        j >= 5 - k
*/

let k = 0;

for (let i = 0; i < 9; i++) {
    let row = "";

    i < 5 ? k++ : k--;
    let x = 1;

    for (let j = 0; j < 5; j++) {
        if (j >= 5 - k) {
            row += x + " ";
            x++
        } else {
            row += "  ";
        }
    }

    console.log(row);
}