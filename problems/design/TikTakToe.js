// Design a Tic-Tac-Toe game on a larger board where a player wins by placing k consecutive marks in a line.
/**
 * Rules
The board starts empty.
Players take turns placing marks on the board.
A move is made at position (row, col).
A player wins if, after their move, they have k consecutive marks in any of these directions:
    horizontal
    vertical
    main diagonal
    anti-diagonal
No move will be made on an already occupied cell.

Example
const game = new TicTacToeK(5, 5, 4);
Board is 5 x 5, and 4 in a row wins.
 */

class TicTacToeK {
    constructor(rows, cols, k) {
        this.k = k;
        this.rows = rows;
        this.cols = cols;
        this.board = Array.from({length: rows}, () => new Array(cols).fill(0));
    }

    move(row, col, player) {
        if(this.board[row][col] !== 0) {
            throw new Error("'Invalid move'");
        }
        if (
            row < 0 ||
            row >= this.rows ||
            col < 0 ||
            col >= this.cols
        ) {
            throw new Error("Out of bounds");
        }
        this.board[row][col] = player;

        const directions = [[0, 1], [1, 0], [1, 1], [1, -1]]; // we need 4 directions and check opposite to them

        for(const [dr, dc] of directions) {
            // we have to check both direction e.g if our move is in center xx_xx then we have to check left and right so that's why we need to sum and exclude 1 because we inclu starting cell twice
            const total = this.count(row, col, dr, dc, player) + this.count(row, col, -dr, -dc, player) - 1;
            if(total >= this.k) {
                return player;
            }
        }

        return 0;
    }

    count(row, col, dr, dc, player) {
        let newRow = row;
        let newCol = col;
        let totalCounter = 0;

        while(newRow >= 0 &&
            newCol >= 0 &&
            newRow < this.rows &&
            newCol < this.cols &&
            this.board[newRow][newCol] === player) {
                totalCounter++;
                newRow += dr;
                newCol += dc;
        }

        return totalCounter;
    }
}

// Test cases
const ticTacToeTests = [
    {
        name: 'Horizontal win',
        rows: 3, cols: 3, k: 3,
        moves: [
            [0, 0, 1], [1, 0, 2],
            [0, 1, 1], [1, 1, 2],
            [0, 2, 1]  // Player 1 wins horizontally
        ],
        expectedResults: [0, 0, 0, 0, 1]
    },
    {
        name: 'Vertical win',
        rows: 3, cols: 3, k: 3,
        moves: [
            [0, 0, 1], [0, 1, 2],
            [1, 0, 1], [1, 1, 2],
            [2, 0, 1]  // Player 1 wins vertically
        ],
        expectedResults: [0, 0, 0, 0, 1]
    },
    {
        name: 'Main diagonal win',
        rows: 3, cols: 3, k: 3,
        moves: [
            [0, 0, 1], [0, 1, 2],
            [1, 1, 1], [0, 2, 2],
            [2, 2, 1]  // Player 1 wins on main diagonal
        ],
        expectedResults: [0, 0, 0, 0, 1]
    },
    {
        name: 'Anti-diagonal win',
        rows: 3, cols: 3, k: 3,
        moves: [
            [0, 2, 1], [0, 0, 2],
            [1, 1, 1], [1, 0, 2],
            [2, 0, 1]  // Player 1 wins on anti-diagonal
        ],
        expectedResults: [0, 0, 0, 0, 1]
    },
    {
        name: 'Player 2 wins',
        rows: 3, cols: 3, k: 3,
        moves: [
            [0, 0, 1], [1, 0, 2],
            [0, 1, 1], [1, 1, 2],
            [2, 2, 1], [1, 2, 2]  // Player 2 wins horizontally
        ],
        expectedResults: [0, 0, 0, 0, 0, 2]
    },
    {
        name: 'No winner yet',
        rows: 3, cols: 3, k: 3,
        moves: [
            [0, 0, 1], [0, 1, 2],
            [0, 2, 1], [1, 0, 2]
        ],
        expectedResults: [0, 0, 0, 0]
    },
    {
        name: 'Larger board - 4 in a row to win',
        rows: 5, cols: 5, k: 4,
        moves: [
            [2, 0, 1], [0, 0, 2],
            [2, 1, 1], [0, 1, 2],
            [2, 2, 1], [0, 2, 2],
            [2, 3, 1]  // Player 1 wins with 4 in a row
        ],
        expectedResults: [0, 0, 0, 0, 0, 0, 1]
    },
    {
        name: 'Win by completing middle (xx_xx pattern)',
        rows: 5, cols: 5, k: 4,
        moves: [
            [2, 0, 1], [0, 0, 2],
            [2, 1, 1], [0, 1, 2],
            [2, 3, 1], [0, 2, 2],
            [2, 2, 1]  // Player 1 completes middle: X X _ X -> X X X X
        ],
        expectedResults: [0, 0, 0, 0, 0, 0, 1]
    },
    {
        name: 'Invalid move - cell occupied',
        rows: 3, cols: 3, k: 3,
        moves: [
            [0, 0, 1],
            [0, 0, 2]  // Invalid - cell already taken
        ],
        expectedResults: [0, 'Invalid move']
    },
    {
        name: 'Diagonal win on larger board',
        rows: 5, cols: 5, k: 4,
        moves: [
            [0, 0, 1], [0, 1, 2],
            [1, 1, 1], [0, 2, 2],
            [2, 2, 1], [0, 3, 2],
            [3, 3, 1]  // Player 1 wins diagonally
        ],
        expectedResults: [0, 0, 0, 0, 0, 0, 1]
    }
];

// Run tests
ticTacToeTests.forEach(tc => {
    const game = new TicTacToeK(tc.rows, tc.cols, tc.k);
    let passed = true;

    for (let i = 0; i < tc.moves.length; i++) {
        const [row, col, player] = tc.moves[i];
        const result = game.move(row, col, player);
        if (result !== tc.expectedResults[i]) {
            console.log(`FAILED: ${tc.name}`);
            console.log(`  Move ${i + 1}: (${row}, ${col}) by player ${player}`);
            console.log(`  Expected: ${tc.expectedResults[i]}, Got: ${result}`);
            passed = false;
            break;
        }
    }

    if (passed) {
        console.log(`PASSED: ${tc.name}`);
    }
});