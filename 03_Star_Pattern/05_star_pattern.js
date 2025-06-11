/*
    5. Star Pattern Problem
    
            *
          * * *
        * * * * *
      * * * * * * *
    * * * * * * * * *
    0 1 2 3 4 5 6 7 8 ---> j

    Step - 1

        i            j
        0            4
        1          3 4 5
        2        2 3 4 5 6
        3      1 2 3 4 5 6 7
        4    0 1 2 3 4 5 6 7 8

    Step - 2

        i     j
        0    j >= 4 && j <= 4
        1    j >= 3 && j <= 5
        2    j >= 2 && j <= 6
        3    j >= 1 && j <= 7
        4    j >= 0 && j <= 8

    Step - 3

        j >= 4 - i && j <= 4 + i
*/

for (let i = 0; i < 5; i++) {
    let row = "";
    for (let j = 0; j < 9; j++) {
        if (j >= 4 - i && j <= 4 + i) {
            row = row + "* ";
        } else {
            row += "  ";
        }
    }
    console.log(row);
}

/*
    i: outer loop index → controls row number (0 to 4)
    j: inner loop index → controls column number (0 to 8)
    row: the string that will hold stars and spaces for that row

    Dry Run:

    i = 0:

        4 - i = 4, 4 + i = 4
        j loop (0–8):

        - only when j = 4, condition is true → row += "* "
        - all others → row += "  "
        - row: "        *         " → center aligned single star

    i = 1:

        4 - i = 3, 4 + i = 5
        j = 3 to 5 → stars
        row: "      * * *       "

    i = 2:

        4 - i = 2, 4 + i = 6
        j = 2 to 6 → stars
        row: "    * * * * *     "

    i = 3:

        4 - i = 1, 4 + i = 7
        j = 1 to 7 → stars
        row: "  * * * * * * *   "

    i = 4:

        4 - i = 0, 4 + i = 8
        j = 0 to 8 → stars
        row: "* * * * * * * * * "

    Final Output:

            *         
          * * *       
        * * * * *     
      * * * * * * *   
    * * * * * * * * * 
*/