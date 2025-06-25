/*
    10. Star Pattern Problem

    *  *  *  *  *  *  *
       *  *  *  *  *
          *  *  *
             *

    Step - 1

        i              j

        0     0  1  2  3  4  5  6
        1        1  2  3  4  5
        2           2  3  4
        3              3


    Step - 2

        i           j

        0       j >= 0 && j <= 6   
        1       j >= 1 && j <= 5
        2       j >= 2 && j <= 4
        3       j >= 3 && j <= 3

    Step - 3

        j >= i && j <= 7 - i
*/

for (let i = 0; i < 4; i++) {
    let row = "";

    for (let j = 0; j < 7; j++) {
        if (j >= i && j <= 6 - i) {
            row += "* ";
        } else {
            row += "  ";
        }
    }
    console.log(row);
}
