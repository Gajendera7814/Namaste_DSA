
/*<------------------------------------------- Print Increasing -------------------------------------------------------->*/

/*  n = 4 (Bigger Problem)

    1
    2
    3
    4

    n = 3 (Smaller Problem)

    1
    2
    3
    4  --> Just Print 4 here (Self Work)

    PD(4) --> Bigger Problem
    PD(3) --> Smaller Problem
    Print(4) --> Self Work
*/

const PI = (n) => {
    if(n <= 0) return;

    PI(n - 1);
    console.log(n);
};
PI(4);

/*
    Output -
    1
    2
    3
    4
*/

/*
    Call Stack -

    Initial State -
    +----------------------+
    | Step 6:              |
    |    if(n <= 0);       | <- Current (Base case)
    |    return;           |
    +----------------------+
    | Step 5:              |
    |    n = 1;            |
    |    PI(0);            |
    +----------------------+
    | Step 4:              |
    |    n = 2;            |
    |    PI(1);            |
    +----------------------+
    | Step 3:              |
    |    n = 3;            |
    |    PI(2);            |
    +----------------------+
    | Step 2:              |
    |    n = 4;            |
    |    PI(3);            |
    +----------------------+
    | Step 1: PI(4)        | Initial function call frame.
    +----------------------+



    Final State -
    +----------------------+
    | Step 6:              |
    |    if(n <= 0);       | --> Base case reached, return and remove from the call stack.
    |    return;           |
    +----------------------+
    | Step 5:              |
    |    n = 1;            |
    |    PI(0);            |
    |    console.log(1);   | --> Print 1 (then remove it from the call stack)
    +----------------------+
    | Step 4:              |
    |    n = 2;            |
    |    PI(1);            |
    |    console.log(2);   | --> Print 2 (then remove it from the call stack)
    +----------------------+
    |    Step 3:           |
    |    n = 3;            |
    |    PI(2);            |
    |    console.log(3);   | --> Print 3 (then remove it from the call stack)
    +----------------------+
    |    Step 2:           |
    |    n = 4;            |
    |    PI(3);            |
    |    console.log(4);   | --> Print 4 (then remove it from the call stack)
    +----------------------+
    |   Step 1: PI(4)      | Initial function call frame.
    +----------------------+

*/



const PDI = (n) => {
    if(n === 0) return;

    console.log("hello " + n);
    PDI(n - 1);
    console.log("bye", + n);
};
PDI(4);

/*
    hello 4
    hello 3
    hello 2
    hello 1
    bye 1
    bye 2
    bye 3
    bye 4
*/

/*
    Call Stack -

    Initial State -
    +---------------------------------+
    | Step 6:                         |
    |    if(n <= 0);                  | --> Base case reached, return and remove from the call stack.
    |    return;                      |
    +---------------------------------+
    | Step 5:                         |
    |    n = 1;                       |
    |    console.log("hello " + n);   | --> Print hello 1
    |    PDI(0);                      |
    +---------------------------------+
    | Step 4:                         |
    |    n = 2;                       |
    |    console.log("hello " + n);   | --> Print hello 2
    |    PDI(1);                      |
    +---------------------------------+
    | Step 3:                         |
    |    n = 3;                       |
    |    console.log("hello " + n);   | --> Print hello 3
    |    PDI(2);                      |
    +---------------------------------+
    | Step 2:                         |
    |    n = 4;                       |
    |    console.log("hello " + n);   | --> Print hello 4
    |    PDI(3);                      |
    +---------------------------------+
    | Step 1: PDI(4)                  | Initial function call frame.
    +---------------------------------+



    Final State -
    +---------------------------------+
    | Step 6:                         |
    |    if(n <= 0);                  | <- Current (Base case)
    |    return;                      |
    +---------------------------------+
    | Step 5:                         |
    |    n = 1;                       |
    |    console.log("hello " + n);   |
    |    PDI(0);                      |
    |    console.log("bye " + n);     | --> Print bye 1 (then remove it from the call stack)
    +---------------------------------+
    | Step 4:                         |
    |    n = 2;                       |
    |    console.log("hello " + n);   |
    |    PDI(1);                      |
    |    console.log("bye " + n);     | --> Print bye 2 (then remove it from the call stack)
    +---------------------------------+
    | Step 3:                         |
    |    n = 3;                       |
    |    console.log("hello " + n);   |
    |    PDI(2);                      |
    |    console.log("bye " + n);     | --> Print bye 3 (then remove it from the call stack)
    +---------------------------------+
    | Step 2:                         |
    |    n = 4;                       |
    |    console.log("hello " + n);   |
    |    PDI(3);                      |
    |    console.log("bye " + n);     | --> Print bye 4 (then remove it from the call stack)
    +---------------------------------+
    | Step 1: PDI(4)                  | Initial function call frame.
    +---------------------------------+

*/
