

const findPathInFibonacciTreeTest = (order, source, dest) => {
    // build sizes for each treeLevel (order)
    // check whether our source is in in this subtree index ranges
    // go deeper
    const sizes = buildSizesT(order);

    const pathToSource = buildPathT(1, order, source, sizes); 
    const pathToDest = buildPathT(1, order, dest, sizes);

    return buildFullPath(pathToSource, pathToDest);
}

const buildSizesT = (maxOrder) => {
    // O(n)
    const sizesArr = new Array(maxOrder + 1).fill(0);

    if (maxOrder >= 0) sizesArr[0] = 0;
    if (maxOrder >= 1) sizesArr[1] = 1;

    for(let i = 2; i <= maxOrder; i++) {
        sizesArr[i] = sizesArr[i - 2] + sizesArr[i - 1] + 1;
    }

    return sizesArr;
}

const buildPathT = (nodeIdx, currOrder, targetNodeIdx, sizes) => {
    // O(n)
    if(currOrder === 0) throw new Error('invalid');
    if(nodeIdx === targetNodeIdx) return "";
    if(currOrder <= 1) throw new Error('invalid');

    const leftSubtreeSize = sizes[currOrder - 2];
    const leftSubtreeRootIdx = nodeIdx + 1;
    const leftSubtreeEndIdx = leftSubtreeRootIdx + leftSubtreeSize - 1;
    const rightSubtreeRootIdx = leftSubtreeEndIdx + 1;

    if(targetNodeIdx >= leftSubtreeRootIdx && targetNodeIdx <= leftSubtreeEndIdx) {
        return "L" + buildPathT(leftSubtreeRootIdx, currOrder - 2, targetNodeIdx, sizes);
    }
    return "R" + buildPathT(rightSubtreeRootIdx, currOrder - 1, targetNodeIdx, sizes);
}

const buildFullPath = (pathFromRootToSource, pathFromRootToDest) => {
    let commonPrefixLength = 0;
    while(commonPrefixLength < pathFromRootToSource.length && 
        commonPrefixLength < pathFromRootToDest.length &&
        pathFromRootToSource[commonPrefixLength]  === pathFromRootToDest[commonPrefixLength]) 
        {
            commonPrefixLength++;
        }
    
    const goUp = 'U'.repeat(pathFromRootToSource.length - commonPrefixLength);
    const goDown = pathFromRootToDest.slice(commonPrefixLength);
    return goUp + goDown;
}

findPathInFibonacciTreeTest(3, 0, 1)  // ❌ invalid (too small)
findPathInFibonacciTreeTest(3, 1, 5)  // ❌ invalid (too big)

findPathInFibonacciTreeTest(2, 1, 2) === "R"
findPathInFibonacciTreeTest(2, 2, 1) === "U"

