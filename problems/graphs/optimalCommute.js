/**
 * 🧩 Problem: Optimal Commute
    You are given a 2D grid representing a city.
    Each cell in the grid contains one of the following:

    "S" — starting point
    "D" — destination
    "X" — blocked cell (cannot be used)
    "1", "2", "3", "4" — transport modes

    🚗 Transport Modes
    You are also given two arrays:

    time[i]  // time per move using mode i
    cost[i]  // total cost of using mode i

    📏 Movement Rules
    - You can move in 4 directions only.
    - You cannot move through "X" cells
    - You must choose exactly one transport mode for the entire journey
    Once a mode is chosen:
    - you can only move through cells of that mode
    - you may also move through "S" and "D"
    - you cannot switch modes during the route
    🎯 Goal
    Find the best transport mode to travel from "S" to "D".
 */
// return best mode or -1


function optimalCommute(grid, time, cost) {
    const n = grid.length;
    const m = grid[0].length;   

    let start = null;
    let dest = null;

    const modes = [1, 2, 3, 4];

    for(let i = 0; i < n; i++) {
        for(let j = 0; j < m; j++) {
            const cell = grid[i][j];
            if(cell === "S") start = [i, j];
            if(cell === "D") dest = [i, j];
        }
    }

    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const bfs = (mode) => {
        let stepCount = 0;
        const queue = [start];
        const visited = new Set();
        visited.add(`${start[0]},${start[1]}`);

        while(queue.length) {
            const size = queue.length;
            for(let i = 0; i < size; i++) {
                const [row, col] = queue.shift();
                if(row === dest[0] && col === dest[1]) {
                    return stepCount;
                }
                for(const [dr, dc] of directions) {
                    const newRow = row + dr;
                    const newCol = col + dc;
                    if (newRow < 0 || newCol < 0 || newRow >= n || newCol >= m) {
                        continue;
                    }
                    const key = `${newRow},${newCol}`;
                    if (visited.has(key)) continue;
    
                    const cell = grid[newRow][newCol];
                    if (cell === "X") continue;
    
                    if (cell !== mode && cell !== "S" && cell !== "D") {
                        continue;
                    }
                    visited.add(key);
                    queue.push([newRow, newCol]);      
                }
            }
            stepCount++;
        }
        return -1; // destination unreachable
    }

    let bestTime = Infinity;
    let bestCost = Infinity;
    let bestMode = -1;

    for(const currMode of modes) {
        let steps = bfs(currMode);
        if(steps === -1) continue;

        const costPerMode = cost[currMode];
        const timePerMode = time[currMode] * steps;

        if(timePerMode < bestTime || (timePerMode === bestTime && costPerMode <= bestCost)) {
            bestTime = timePerMode;
            bestCost = costPerMode;
            bestMode = currMode;
        }
    }

    return bestMode;
}


const test = (grid, time, cost, expected) => {
    const res = optimalCommute(grid, time, cost);
    console.log(res, res === expected ? "✅" : `❌ expected ${expected}`);
};

test([["S", "1", "D"]], [0, 2], [0, 5], 1);

test(
  [
    ["S", "1", "1", "D"],
    ["2", "2", "2", "2"]
  ],
  [0, 3, 1],
  [0, 10, 20],
  2
);

test(
  [
    ["S", "1", "X"],
    ["X", "X", "X"],
    ["2", "D", "2"]
  ],
  [0, 1, 1],
  [0, 5, 5],
  -1
);