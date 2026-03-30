class Heap {
    constructor(compare) {
        this.compare = compare;
        this.data = [];
    }

    size() {
        return this.data.length;
    }

    push(val) {
        this.data.push(val);
        let i = this.data.length - 1;
        while(i > 0) {
            const p = Math.floor((i - 1)/2);
            if(p >= 0 && this.compare(this.data[i], this.data[p])) {
                [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
                i = p;
            } else {
                break;
            }
        }
    }

    pop() {
        if(this.data.length == 1) return this.data.pop();

        const top = this.data[0];
        this.data[0] = this.data.pop();
        let i = 0;

        while(true) {
            let best = i;
            const left = 2*i + 1;
            const right = 2*i + 2;

            if(left < this.data.length && this.compare(this.data[left], this.data[best])) {
                best = left;
            }

            if(right < this.data.length && this.compare(this.data[right], this.data[best])) {
                best = right;
            }

            if(best === i) break;

            [this.data[best], this.data[i]] = [this.data[i], this.data[best]];
            i = best;
        }
        return top;
    }
}

function optimalCommute(grid, time, timeGrid, costGrid) {
    const rows = grid.length;
    const cols = grid[0].length;   

    let start = null;
    let dest = null;

    const modes = ["1", "2", "3", "4"];

    for(let i = 0; i < rows; i++) {
        for(let j = 0; j < cols; j++) {
            const cell = grid[i][j];
            if(cell === "S") start = [i, j];
            if(cell === "D") dest = [i, j];
        }
    }

    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const bfs = (mode) => {
        let stepCount = 0;
        

        // prioritize by time and then cost
        const heap = new Heap((a, b) => {
            if(a[0] !== b[0]) return a[0] < b[0];
            return a[1] < b[1];
        })
        const [startRow, startCol] = start;
        heap.push([0, 0, startRow, startCol]); // currtime, currCost, row, col

        const best = Array.from({ length: rows }, () =>
            Array.from({ length: cols }, () => [Infinity, Infinity])
        );

        best[startRow][startCol] = [0, 0];

        while(heap.size() > 0) {
            const [currTime, currCost, row, col] = heap.pop();

            // stale state check
            if(currTime > best[row][col][0] || 
                (currTime === best[row][col][0] && currCost > best[row][col][1])) continue;

            if(row === dest[0] && col === dest[1]) {
                return [currTime, currCost];
            }

            for(const [dr, dc] of directions) {
                const newRow = row + dr;
                const newCol = col + dc;
                if (newRow < 0 || newCol < 0 || newRow >= rows || newCol >= cols) {
                    continue;
                }

                const cell = grid[newRow][newCol];
                if (cell === "X") continue;

                // // can move only on chosen mode, plus S and D
                if (cell !== mode && cell !== "S" && cell !== "D") continue;
                
                const modeIndex = Number(mode) - 1;
                // Example weighted transition:
                // time depends on mode AND cell
                const nextTime = currTime + time[modeIndex] * timeGrid[newRow][newCol];
                // cost depends on destination cell
                const nextCost = currCost + costGrid[newRow][newCol];    

                if(nextTime < best[newRow][newCol][0] || (nextTime === best[newRow][newCol][0] && nextCost < best[newRow][newCol][1]) ){
                    best[newRow][newCol] = [nextTime, nextCost];
                    heap.push([nextTime, nextCost, newRow, newCol]);
                }
            }
        }
        return [Infinity, Infinity]; // destination unreachable
    }

    let bestTime = Infinity;
    let bestCost = Infinity;
    let bestMode = -1;

    for(const currMode of modes) {
        const [time, cost] = bfs(currMode);
        if(time < bestTime || (time === bestTime && cost < bestCost)) {
            bestTime = time;
            bestCost = cost;
            bestMode = Number(currMode);
        }
    }

    return bestMode;
}


// TIME: O(M * R * C * log(R * C))
// SPACE: O(R * C)


// ---------- TEST 1: Simple path (single valid mode) ----------
console.log("Test 1: Simple path (single valid mode)");

let grid1 = [
  ["S", "1", "1", "D"],
  ["X", "X", "1", "X"],
  ["2", "2", "2", "X"]
];

let time1 = [2, 3, 4, 5];

let timeGrid1 = [
  [0, 1, 1, 0],
  [0, 0, 1, 0],
  [1, 1, 1, 0]
];

let costGrid1 = [
  [0, 5, 5, 0],
  [0, 0, 1, 0],
  [1, 1, 1, 0]
];

console.log("Expected: 1");
console.log("Output:", optimalCommute(grid1, time1, timeGrid1, costGrid1));
console.log("--------------------------------------------------");


// ---------- TEST 2: No possible path ----------
console.log("Test 2: No possible path");

let grid2 = [
  ["S", "1", "X"],
  ["X", "X", "X"],
  ["2", "2", "D"]
];

let time2 = [1, 1, 1, 1];

let timeGrid2 = [
  [0, 1, 0],
  [0, 0, 0],
  [1, 1, 0]
];

let costGrid2 = [
  [0, 1, 0],
  [0, 0, 0],
  [1, 1, 0]
];

console.log("Expected: -1");
console.log("Output:", optimalCommute(grid2, time2, timeGrid2, costGrid2));
console.log("--------------------------------------------------");


// ---------- TEST 3: Tie on time, lower cost wins ----------
console.log("Test 3: Tie on time, lower cost wins");

let grid3 = [
  ["S", "1", "D"],
  ["2", "2", "2"]
];

let time3 = [2, 1, 10, 10];

let timeGrid3 = [
  [0, 1, 0],
  [1, 1, 1]
];

let costGrid3 = [
  [0, 100, 0],
  [1, 1, 1]
];

console.log("Expected: 2 (cheaper cost)");
console.log("Output:", optimalCommute(grid3, time3, timeGrid3, costGrid3));
console.log("--------------------------------------------------");


// ---------- TEST 4: Start next to destination ----------
console.log("Test 4: Start next to destination");

let grid4 = [
  ["S", "D"]
];

let time4 = [1, 2, 3, 4];

let timeGrid4 = [
  [0, 0]
];

let costGrid4 = [
  [0, 0]
];

console.log("Expected: 1 (first valid mode)");
console.log("Output:", optimalCommute(grid4, time4, timeGrid4, costGrid4));
console.log("--------------------------------------------------");


// ---------- TEST 5: Longer path but lower weighted time ----------
console.log("Test 5: Longer path but lower weighted time");

let grid5 = [
  ["S", "1", "1", "D"],
  ["1", "1", "1", "1"]
];

let time5 = [1, 10, 10, 10];

let timeGrid5 = [
  [0, 100, 100, 0],
  [1, 1, 1, 1]
];

let costGrid5 = [
  [0, 1, 1, 0],
  [1, 1, 1, 1]
];

console.log("Expected: 1 (bottom path cheaper time)");
console.log("Output:", optimalCommute(grid5, time5, timeGrid5, costGrid5));
console.log("--------------------------------------------------");


// ---------- TEST 6: Single row ----------
console.log("Test 6: Single row");

let grid6 = [
  ["S", "1", "1", "1", "D"]
];

let time6 = [1, 2, 3, 4];

let timeGrid6 = [
  [0, 1, 1, 1, 0]
];

let costGrid6 = [
  [0, 1, 1, 1, 0]
];

console.log("Expected: 1");
console.log("Output:", optimalCommute(grid6, time6, timeGrid6, costGrid6));
console.log("--------------------------------------------------");


// ---------- TEST 7: Single column ----------
console.log("Test 7: Single column");

let grid7 = [
  ["S"],
  ["2"],
  ["2"],
  ["D"]
];

let time7 = [1, 2, 3, 4];

let timeGrid7 = [
  [0],
  [1],
  [1],
  [0]
];

let costGrid7 = [
  [0],
  [1],
  [1],
  [0]
];

console.log("Expected: 2");
console.log("Output:", optimalCommute(grid7, time7, timeGrid7, costGrid7));
console.log("--------------------------------------------------");


// ---------- TEST 8: Mode exists but useless ----------
console.log("Test 8: Mode exists but useless");

let grid8 = [
  ["S", "1", "X"],
  ["X", "3", "X"],
  ["2", "2", "D"]
];

let time8 = [1, 2, 3, 4];

let timeGrid8 = [
  [0, 1, 0],
  [0, 1, 0],
  [1, 1, 0]
];

let costGrid8 = [
  [0, 1, 0],
  [0, 1, 0],
  [1, 1, 0]
];

console.log("Expected: 2");
console.log("Output:", optimalCommute(grid8, time8, timeGrid8, costGrid8));
console.log("--------------------------------------------------");


// ---------- TEST 9: Large weights ----------
console.log("Test 9: Large weights");

let grid9 = [
  ["S", "1", "D"]
];

let time9 = [1000000, 1000000, 1000000, 1000000];

let timeGrid9 = [
  [0, 1, 0]
];

let costGrid9 = [
  [0, 1, 0]
];

console.log("Expected: 1");
console.log("Output:", optimalCommute(grid9, time9, timeGrid9, costGrid9));
console.log("--------------------------------------------------");


// ---------- TEST 10: Equal time and cost ----------
console.log("Test 10: Equal time and cost");

let grid10 = [
  ["S", "1", "D"]
];

let time10 = [1, 1, 1, 1];

let timeGrid10 = [
  [0, 1, 0]
];

let costGrid10 = [
  [0, 1, 0]
];

console.log("Expected: 1 (first mode chosen)");
console.log("Output:", optimalCommute(grid10, time10, timeGrid10, costGrid10));
console.log("--------------------------------------------------");