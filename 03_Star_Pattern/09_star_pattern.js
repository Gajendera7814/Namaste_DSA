/*
    9. Star Pattern Problem

    *
    * *
    * * *
    * * * *
    * * * * *
    * * * *
    * * *
    * *
    * 

    Step - 1

        i        j
        0     0
        1     0  1
        2     0  1  2
        3     0  1  2  3
        4     0  1  2  3  4
        5     0  1  2  3
        6     0  1  2
        7     0  1
        8     0

    Step - 2

        i       k         j
        0       0      j <= 0
        1       1      j <= 1
        2       2      j <= 2
        3       3      j <= 3
        4       4      j <= 4
        5       3      j <= 3
        6       2      j <= 2
        7       1      j <= 1
        8       0      j <= 0

    Step - 3

        j < k
*/

let k = 0;

for (let i = 0; i < 9; i++) {
    let row = "";
    i < 5 ? k++ : k--;

    for (let j = 0; j < 5; j++) {
        if (j < k) {
            row += "* ";
        }
    }
    console.log(row);
}
