// Recursion: Function calls itself to solve smaller version of the same problem 

/* TWO PARTS OF RECURSION: 
    1. Base Case: top condition(when to stop calling itself)
    2. Recursive Case: part where function calls itself
*/

/*
Real Life Examples:-

1. Queue of people
2. Comment Threads [eg: Reddit]
3. Organisational Hierarchies
*/

function fact(n) {
    if (n == 0) return 1;
    return n * fact(n - 1);
}
console.log("Factorial using recursion: ", fact(4));

function printOneToN(n) {
    let arr = [];
    if (n < 1) return arr;
    console.log(n);
    printOneToN(--n);
}
console.log(printOneToN(10));