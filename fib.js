function fibIterative(n) {
    let array = [0, 1];
    for (let index = 2; index < n; index++) {
        array[index] = array[index - 1] + array[index - 2];
    }
    return array;
}

function fibRec(array, n) {
    console.log("This was printed recursively");
    if (array[n]) {
        return array[n];
    }
    if (n == 0) {
        array[0] = 0;
        return 0;
    }
    if (n == 1) {
        array[1] = 1;
        return 1;
    }
    const num = fibRec(array, n - 1) + fibRec(array, n - 2);
    array[n] = num;
    return num;
}

console.log(fibIterative(8));
let arr = [];
fibRec(arr, 7);
console.log(arr);
