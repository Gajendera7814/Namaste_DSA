/*
    8. Star Pattern Problem
    
          *
        * * *
      * * * * *
    * * * * * * *
      * * * * *
        * * *
          *

    Step - 1

        i        j
        0        3
        1      2 3 4
        2    1 2 3 4 5
        3  0 1 2 3 4 5 6
        4    1 2 3 4 5
        5      2 3 4
        6        3

    Step - 2

        i   k           j
        0   0    j >= 3 && j <= 3
        1   1    j >= 2 && j <= 4
        2   2    j >= 1 && j <= 5
        3   3    j >= 0 && j <= 6
        4   2    j >= 1 && j <= 5
        5   1    j >= 2 && j <= 4
        6   0    j >= 3 && j <= 3

    Step - 3

        j >= 3 - k && j <= 3 + k
*/

for (let i = 0; i < 7; i++) {
    let row = "";
    let k = i <= 3 ? i : 6 - i;

    for (let j = 0; j < 7; j++) {
        if (j >= 3 - k && j <= 3 + k) {
            row += " *";
        } else {
            row += "  ";
        }
    }
    console.log(row);
}
