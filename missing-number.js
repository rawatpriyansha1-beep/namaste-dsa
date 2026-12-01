function missingNumber(arr) {
    let n = arr.length;
    n = Math.floor((n * (n + 1) / 2));
    let result = 0;
    for (const val of arr) {
        result += val;
    }
    return n - result;

}

function missingUsingFind(arr) {
    for (let i = 0; i <= arr.length; i++) {

        const found = arr.find((item) => item === i);

        if (found === undefined) {
            return i;
        }
    }
}
let arr = [1, 2, 0, 9, 5, 4, 6, 7, 8];
console.log("Missing number solution: ", missingNumber(arr));
console.log("Missing number solution using find: ", missingUsingFind(arr));