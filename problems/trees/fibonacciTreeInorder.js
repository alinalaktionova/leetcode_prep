// pass ranges instead of rootIdx because [leftSubtree] [root] [rightSubtree]
const findPathInFibonacciTreeInorder = (treeLevel, source, dest) => {
    const subtreeSizes = buildSizes(treeLevel);
    const totalNodes = subtreeSizes[treeLevel];

    const pathToSource = buildPathInOrder(0, totalNodes - 1, treeLevel, source, subtreeSizes);
    const pathToDest = buildPathInOrder(0, totalNodes - 1, treeLevel, dest, subtreeSizes);

    return buildFinalPath(pathToSource, pathToDest);
}

const buildSizes = (maxTreeLevel) => {
    const sizes = new Array(maxTreeLevel + 1).fill(0);
    
    sizes[0] = 1;
    if(maxTreeLevel >= 1) {
        sizes[1] = 1;
    }

    for(let i = 2; i <= maxTreeLevel; i++) {
        sizes[i] = sizes[i - 2] + sizes[i - 1] + 1;
    }

    return sizes;
}

const buildPathInOrder = (startRootIdx, endRootIdx, currTreeLevel, targetNodeIdx, sizes) => {
    if(currTreeLevel <= 1) {
        if(startRootIdx === targetNodeIdx) return "";
        throw new Error('Invalid');
    }

    const leftSubtreeSize = sizes[currTreeLevel - 2];
    const rootIdx = startRootIdx + leftSubtreeSize;

    if(rootIdx === targetNodeIdx) return "";

    if(targetNodeIdx < rootIdx) {
        return "L" + buildPathInOrder(startRootIdx, rootIdx - 1, currTreeLevel - 2, targetNodeIdx, sizes);
    }
    return "R" + buildPathInOrder(rootIdx + 1, endRootIdx, currTreeLevel - 1, targetNodeIdx, sizes);
}

const buildFinalPath = (pathToSource, pathToDest) => {
    let commonPrefixLength = 0;
    while(commonPrefixLength < pathToSource.length 
        && commonPrefixLength < pathToDest.length 
        && pathToSource[commonPrefixLength] === pathToDest[commonPrefixLength]) {
            commonPrefixLength++;
        }

    const goUp = "U".repeat(pathToSource.length - commonPrefixLength);
    const goDown = pathToDest.slice(commonPrefixLength);
    return goUp + goDown;
}
