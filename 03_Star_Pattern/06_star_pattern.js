/*
    6. Star Pattern Problem
    
            *
          *   *
        *   *   *
      *   *   *   *
    *   *   *   *   *

    Step - 1

        i            j
        0            4
        1          3   5
        2        2   4   6
        3      1   3   5   7
        4    0   2   4   6   8

    Step - 2

        i     j
        0    j >= 4 && j <= 4 && k
        1    j >= 3 && j <= 5 && k
        2    j >= 2 && j <= 6 && k
        3    j >= 1 && j <= 7 && k
        4    j >= 0 && j <= 8 && k

    Step - 3

        j >= 4 - i && j <= 4 + i && k
*/

/* variable k is used as a toggle (ON/OFF switch) to alternate between printing a * and skipping it */

for (let i = 0; i < 5; i++) {
    let row = "";
    let k = 1;

    for (let j = 0; j < 9; j++) {
        if (j >= 4 - i && j <= 4 + i && k) {
            row = row + "* ";
            k = 0;
        } else {
            row = row + "  ";
            k = 1;
        }
    }
    console.log(row);
}