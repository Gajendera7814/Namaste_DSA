/*
    2. Star Pattern Problem
    
            *
          * *
        * * *
      * * * *
    * * * * *
    

    Step - 1

        i      j
        0           4
        1         3 4
        2       2 3 4
        3     1 2 3 4
        4   0 1 2 3 4


    Step - 2

        i     j
        0   j <= 4
        1   j <= 3
        2   j <= 2
        3   j <= 1
        4   j <= 0

    Step - 3

        j <= 4 - i
*/

for (let i = 0; i < 5; i++) {
    let row = "";

    for (let j = 0; j < 5; j++) {
        if (j < 4 - i) {
            row += "  ";
        } else {
            row += "* ";
        }
    }
    console.log(row);
}
