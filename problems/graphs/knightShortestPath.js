// Problem: Knight Shortest Path
// On a chessboard, a knight moves in an L-shape:
// 2 squares in one direction
// 1 square perpendicular

// The knight may visit the same square multiple times, but optimal solutions avoid cycles.
// The goal is to find the shortest path in number of moves. 


//BFS + visited arr

// Return:
// minimum moves
// actual path


// Clean problem statements
// A) Main problem
// Given target (x, y), return the minimum number of knight moves from (0,0) to (x,y) on an infinite chessboard.
// B) Follow-up
// Return one shortest path as well.

const knightShortestPath = (x, y) => {
    const directions = [[-2, -1], [-2, 1], [-1, 2], [1, 2], [2, 1], [2, -1], [1, -2], [-1, -2]];

    x = Math.abs(x);
    y = Math.abs(y);

    const queue = [[0, 0]];
    const visited = new Set(['0,0']);

    let moves = 0;
    const parentChildMap = new Map();
    parentChildMap.set('0,0', null); // we save child to parent map (where we go from child)

    while(queue.length) {
        const size = queue.length;

        for(let i = 0; i < size; i++) {
            const [row, col] = queue.shift();
            if(row === x && col === y) {
                const path = [];
                let current = `${row},${col}`;

                // we get current child and iterate until it's null (starting point)
                while(current !== null) {
                    const [r, c] = current.split(',').map(Number);
                    path.push([r, c]);
                    current = parentChildMap.get(current);
                }
                return {
                    distance: moves,
                    path: path.reverse()
                };
            }

            for(const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;
                if(newRow < -2 || newCol <- 2 || newRow >= x + 2 || newCol >= y + 2) continue;

                const childKey = `${newRow},${newCol}`;
                const parentKey = `${row},${col}`;
                if(visited.has(childKey)) continue;

                parentChildMap.set(childKey, parentKey);
                visited.add(childKey);
                queue.push([newRow, newCol]);
            }
        }

        moves++;
    }

    return -1;
}

// Helper to validate knight path
const isValidKnightPath = (path, targetX, targetY) => {
    if (!path || path.length === 0) return false;

    // Must start at origin
    if (path[0][0] !== 0 || path[0][1] !== 0) return false;

    // Must end at target (using abs since code converts to positive)
    const endX = Math.abs(targetX);
    const endY = Math.abs(targetY);
    const last = path[path.length - 1];
    if (last[0] !== endX || last[1] !== endY) return false;

    // Each step must be valid knight move
    const validMoves = new Set(['2,1', '2,-1', '-2,1', '-2,-1', '1,2', '1,-2', '-1,2', '-1,-2']);
    for (let i = 1; i < path.length; i++) {
        const dr = path[i][0] - path[i-1][0];
        const dc = path[i][1] - path[i-1][1];
        if (!validMoves.has(`${dr},${dc}`)) return false;
    }

    return true;
};

// Test cases
// Knight moves in L-shape: 2 squares + 1 perpendicular
// Returns { distance, path }
const testCasesKnight = [
    { x: 0, y: 0, expectedDist: 0, desc: 'Already at destination' },
    { x: 2, y: 1, expectedDist: 1, desc: 'Direct knight move' },
    { x: 1, y: 2, expectedDist: 1, desc: 'Direct knight move (symmetric)' },
    { x: 3, y: 3, expectedDist: 2, desc: 'Two moves to diagonal' },
    { x: 4, y: 4, expectedDist: 4, desc: 'Diagonal requires 4 moves' },
    { x: 1, y: 0, expectedDist: 3, desc: 'Adjacent square needs 3 moves' },
    { x: 1, y: 1, expectedDist: 2, desc: 'Diagonal adjacent' },
    { x: -2, y: -1, expectedDist: 1, desc: 'Negative coords (uses abs)' },
    { x: 5, y: 5, expectedDist: 4, desc: 'Larger diagonal' },
    { x: 0, y: 4, expectedDist: 2, desc: 'Straight line' },
];

testCasesKnight.forEach((test, i) => {
    const result = knightShortestPath(test.x, test.y);
    if (result === -1) {
        const status = test.expectedDist === -1 ? '✓' : '✗';
        console.log(`Test ${i + 1}: ${status} | (${test.x},${test.y}) | No path found | ${test.desc}`);
    } else {
        const distOk = result.distance === test.expectedDist;
        const pathOk = isValidKnightPath(result.path, test.x, test.y);
        const status = distOk && pathOk ? '✓' : '✗';
        const pathStr = result.path.map(p => `(${p[0]},${p[1]})`).join('→');
        console.log(`Test ${i + 1}: ${status} | (${test.x},${test.y}) | Dist: ${result.distance} | Path: ${pathStr} | ${test.desc}`);
    }
});