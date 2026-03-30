//  Find Path in Fibonacci Tree 

const findPathInFibonacciTree = (treeLevel, source, dest) => {
    const subtreeSizes = buildSubtreeSizes(treeLevel);
    
    const pathFromRootToSource = findPath(0, treeLevel, source, subtreeSizes);
    const pathFromRootToDest = findPath(0, treeLevel, dest, subtreeSizes);

    return buildPathBetweenNodes(pathFromRootToSource, pathFromRootToDest);
}

const buildSubtreeSizes = (treeLevel) => {
    const sizes = new Array(treeLevel + 1).fill(0);

    sizes[0] = 1;
    if(treeLevel >= 1) {
        sizes[1] = 1;
    }

    for(let i = 2; i <= treeLevel; i++) {
        // tree size: root + left subtree + rigth subtree
        sizes[i] = 1 + sizes[i - 2] + sizes[i - 1];
    }
    return sizes;
}

const findPath = (rootIdx, currLevel, targetNodeIdx, subtreeSizes) => {
    if(rootIdx === targetNodeIdx) return "";
    if(currLevel <= 1) throw new Error("invalid input");

    const leftSubtreeSize = subtreeSizes[currLevel - 2];
    const leftSubtreeRootIdx = rootIdx + 1;
    const leftSubtreeEndIdx = leftSubtreeRootIdx + leftSubtreeSize - 1;

    const rightSubtreeStartIdx = leftSubtreeEndIdx + 1;

    if(targetNodeIdx >= leftSubtreeRootIdx && targetNodeIdx <= leftSubtreeEndIdx) {
        return 'L' + findPath(leftSubtreeRootIdx, currLevel - 2, targetNodeIdx, subtreeSizes);
    }
    return 'R' + findPath(rightSubtreeStartIdx, currLevel - 1, targetNodeIdx, subtreeSizes);
}

const buildPathBetweenNodes = (pathFromRootToSource, pathFromRootToDest) => {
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

// Test cases
// Fibonacci tree: level n has 1 + F(n-2) + F(n-1) nodes
// Sizes: L0=1, L1=1, L2=3, L3=5, L4=9
//
// Level 3 tree (5 nodes, indices 0-4):
//       0
//      / \
//     1   2
//        / \
//       3   4
//
// Level 4 tree (9 nodes, indices 0-8):
//         0
//        / \
//       1   4
//      /\   /\
//     2  3 5  6
//            /\
//           7  8

const fibTreeTests = [
    {
        name: 'Same node (source == dest)',
        treeLevel: 3,
        source: 0,
        dest: 0,
        expected: ''
    },
    {
        name: 'Root to left child',
        treeLevel: 3,
        source: 0,
        dest: 1,
        expected: 'L'
    },
    {
        name: 'Root to right child',
        treeLevel: 3,
        source: 0,
        dest: 2,
        expected: 'R'
    },
    {
        name: 'Left child to root',
        treeLevel: 3,
        source: 1,
        dest: 0,
        expected: 'U'
    },
    {
        name: 'Left child to right subtree root',
        treeLevel: 3,
        source: 1,
        dest: 2,
        expected: 'UR'
    },
    {
        name: 'Root to right subtree root (level 4)',
        treeLevel: 4,
        source: 0,
        dest: 4,
        expected: 'R'  // Node 4 is root of right subtree
    },
    {
        name: 'Left subtree to right subtree root',
        treeLevel: 4,
        source: 3,
        dest: 4,
        expected: 'UUR'  // 3 is at LR, 4 is at R
    },
    {
        name: 'Node 6 to root',
        treeLevel: 4,
        source: 6,
        dest: 0,
        expected: 'UU'  // 6 is at RR
    },
    {
        name: 'Cross subtree: node 1 to node 6',
        treeLevel: 4,
        source: 1,
        dest: 6,
        expected: 'URR'  // 1 is at L, 6 is at RR
    },
    {
        name: 'Level 2 tree - root to left child',
        treeLevel: 2,
        source: 0,
        dest: 1,
        expected: 'L'
    },
    {
        name: 'Deep path in level 4: root to node 8',
        treeLevel: 4,
        source: 0,
        dest: 8,
        expected: 'RRR'  // 8 is at RRR
    }
];

// Run tests
fibTreeTests.forEach(tc => {
    console.log(`\n--- ${tc.name} ---`);
    try {
        const result = findPathInFibonacciTree(tc.treeLevel, tc.source, tc.dest);
        const passed = result === tc.expected;
        console.log(`${passed ? 'PASSED' : 'FAILED'}: ${tc.name}`);
        if (!passed) {
            console.log(`  Expected: "${tc.expected}", Got: "${result}"`);
        }
    } catch (e) {
        console.log(`FAILED: ${tc.name}`);
        console.log(`  Error: ${e.message}`);
    }
});