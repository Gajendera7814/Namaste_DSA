/*
    11. Number Pattern Problem

             1
          2  3  2
       3  4  5  4  3 
    4  5  6  7  6  5  4

    Step - 1

        i          j

        0          4
        1        3 4 5
        2      2 3 4 5 6
        3    1 2 3 4 5 6 7


    Step - 2

        i              j

        0       j >= 4 && j <= 4   
        1       j >= 3 && j <= 5
        2       j >= 2 && j <= 6
        3       j >= 1 && j <= 7

    Step - 3

        j >= 4 - i && j <= 4 + i
*/

for (let i = 0; i < 4; i++) {
    let k = i + 1;
    let row = "";

    for (let j = 0; j < 8; j++) {
        if (j >= 4 - i && j <= 4 + i) {
            row += k + " ";
            j < 4 ? k++ : k--;
        } else {
            row += "  ";
        }
    }

    console.log(row);
}
