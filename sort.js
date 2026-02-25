function mergeSort(array) {
    if (array.length == 1) {
        return array;
    }
    const len = array.length;
    const middle = Math.trunc(len / 2);
    let leftSide = array.slice(0, middle);
    let rightSide = array.slice(middle, len);
    // console.log(leftSide, rightSide, "\n");
    leftSide = mergeSort(leftSide);
    rightSide = mergeSort(rightSide);

    return merge(leftSide, rightSide);
}

function merge(left, right) {
    // console.log("merging: ", left, right, "\n");
    let main = [];
    let mainIndex = 0;
    let leftIndex = 0;
    let rightIndex = 0;
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] < right[rightIndex]) {
            main[mainIndex] = left[leftIndex];
            mainIndex++;
            leftIndex++;
        } else {
            main[mainIndex] = right[rightIndex];
            mainIndex++;
            rightIndex++;
        }
    }
    while (leftIndex < left.length) {
        main[mainIndex] = left[leftIndex];
        mainIndex++;
        leftIndex++;
    }
    while (rightIndex < right.length) {
        main[mainIndex] = right[rightIndex];
        mainIndex++;
        rightIndex++;
    }
    return main;
}

console.log(mergeSort([5, 8, 4, 6, 1]));
