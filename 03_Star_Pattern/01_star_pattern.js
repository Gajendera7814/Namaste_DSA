/*
    1. Star Pattern Problem
    
    *
    * *
    * * *
    * * * *
    * * * * *
    

    Step - 1

        i   j
        0   0
        1   0 1
        2   0 1 2
        3   0 1 2 3
        4   0 1 2 3 4


    Step - 2

        i     j
        0   j <= 0
        1   j <= 1
        2   j <= 2
        3   j <= 3
        4   j <= 4

    Step - 3

        j <= i
*/

for (let i = 0; i < 5; i++) {
    let row = "";
    for (let j = 0; j < 5; j++) {
        if (j <= i) {
            row = row + "* ";
        }
    }
    console.log(row);
}