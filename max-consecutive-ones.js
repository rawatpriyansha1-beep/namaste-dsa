function maxconsecutive(arr) {
    let i = 0;
    let curCount = 0; let maxCount = 0;
    while (i < arr.length) {
        if (arr[i] == 1) {
            curCount++;
            i++;
        } else {
            maxCount = Math.max(curCount, maxCount);
            curCount = 0;
            i++;
        }
    }
    return Math.max(curCount, maxCount);
}

let arr = [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0];
console.log("Max consecutive 1 is :", maxconsecutive(arr));