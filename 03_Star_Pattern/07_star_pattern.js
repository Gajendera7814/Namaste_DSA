/*
    7. Star Pattern Problem
    
    * * * * * * * * *
    * * * *   * * * *
    * * *       * * *
    * *           * *
    *               *

    Step - 1

        i            j
        0     0 1 2 3 4 5 6 7 8
        1     0 1 2 3   5 6 7 8
        2     0 1 2       6 7 8
        3     0 1           7 8
        4     0               8

    Step - 2

        i            j
        0    j <= 4 || j >= 4
        1    j <= 3 || j >= 5
        2    j <= 2 || j >= 6
        3    j <= 1 || j >= 7
        4    j <= 0 || j >= 8

    Step - 3

        j <= 4 - i || j >= 4 + i
*/

for (let i = 0; i < 5; i++) {
    let row = "";
    for (let j = 0; j < 9; j++) {
        if (j <= 4 - i || j >= 4 + i) {
            row = row + "* "
        } else {
            row = row + "  "
        }
    }
    console.log(row);
}