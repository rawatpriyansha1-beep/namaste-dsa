function singleNumber(nums) {
    // map solution
    let map = new Map();

    for (val of nums) {
        if (map.has(val)) {
            map.set(val, map.get(val) + 1);
        } else {
            map.set(val, 1);
        }
    }
    let res = [];
    for ([val, count] of map) {
        if (count === 1) {
            res.push(val);
        } else {
            continue;
        }
    }
    return res;

}

function singleNumberXor(arr) {
    let res = 0;
    for (val of arr) {
        res = res ^ val;
    }
    return res;
}
let arr = [3, 3, 4, 4, 5, 6, 7, 7];
console.log("Solution using map", singleNumber(arr));

let arr1 = [1, 2, 1, 2, 3, 4, 4, 5, 5];
console.log("Solution using XOR", singleNumberXor(arr1));
