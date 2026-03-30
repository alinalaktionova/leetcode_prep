// You are given a 2D grid consisting of 0s and 1s.
// 0 represents an empty cell you can move through.
// 1 represents a blocked cell that you cannot pass.
// Your task is to find the shortest path length 
// from the top-left cell (0,0) to the bottom-right cell (n-1,m-1).

const shortestGridPath = (grid) => {
    const n = grid.length;
    const m = grid[0].length;

    if(grid[0][0] === 1 || grid[n - 1][m - 1] === 1) {
        return -1;
    }
    
    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const queue = [[0, 0]];
    let head = 0;

    const visited = new Set();
    visited.add('0,0');

    let minPathLength = 0;

    while(head < queue.length) {
        const size = queue.length - head;

        for(let i = 0; i < size; i++) {
            const [row, col] = queue[head++];
            if(row === n - 1 && col === m - 1) {
                return minPathLength;
            }

            for(const [dr, dc] of dirs) {
                const newRow = row + dr;
                const newCol = col + dc;
                const newKey = `${newRow},${newCol}`;
                if(newRow >= 0 &&
                    newCol >= 0 &&
                    newRow < n &&
                    newCol < m &&
                    !visited.has(newKey) && 
                    grid[newRow][newCol] === 0
                ) {
                    visited.add(newKey);
                    queue.push([newRow, newCol]);
                }
            }
        }

        minPathLength++;
    }

    return -1;
}

// Test cases
// 0 = empty (passable), 1 = blocked
// Find shortest path from (0,0) to (n-1, m-1)
const testCasesGrid = [
    {
        grid: [[0]],
        expected: 0,
        desc: 'Single cell, already at destination'
    },
    {
        grid: [
            [0, 0],
            [0, 0]
        ],
        expected: 2,
        desc: '2x2 grid, path length 2'
    },
    {
        grid: [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ],
        expected: 4,
        desc: '3x3 open grid, shortest is 4 steps'
    },
    {
        grid: [
            [0, 1, 0],
            [0, 1, 0],
            [0, 0, 0]
        ],
        expected: 4,
        desc: '3x3 with wall, must go around'
    },
    {
        grid: [
            [0, 0, 0],
            [1, 1, 0],
            [0, 0, 0]
        ],
        expected: 4,
        desc: 'Horizontal wall, go right then down'
    },
    {
        grid: [
            [0, 1],
            [1, 0]
        ],
        expected: -1,
        desc: 'Blocked path, no solution'
    },
    {
        grid: [
            [1, 0],
            [0, 0]
        ],
        expected: -1,
        desc: 'Start cell blocked'
    },
    {
        grid: [
            [0, 0],
            [0, 1]
        ],
        expected: -1,
        desc: 'End cell blocked'
    },
    {
        grid: [
            [0, 0, 0, 0],
            [1, 1, 1, 0],
            [0, 0, 0, 0],
            [0, 1, 1, 0]
        ],
        expected: 6,
        desc: '4x4 maze'
    },
    {
        grid: [
            [0, 0, 0],
            [0, 0, 0]
        ],
        expected: 3,
        desc: '2x3 rectangular grid'
    },
];

testCasesGrid.forEach((test, i) => {
    try {
        const result = shortestGridPath(test.grid);
        const status = result === test.expected ? '✓' : '✗';
        console.log(`Test ${i + 1}: ${status} | Expected: ${test.expected} | Got: ${result} | ${test.desc}`);
    } catch (e) {
        console.log(`Test ${i + 1}: ✗ | Expected: ${test.expected} | Error: ${e.message} | ${test.desc}`);
    }
});