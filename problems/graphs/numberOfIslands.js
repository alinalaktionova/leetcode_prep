const numberOfIslands = (grid) => {
    const m = grid.length;
    const n = grid[0].length;

    const exploreIsland = (row, col) => {
        if(row >= 0 && col >=0 && row < m && col < n && grid[row][col] == '1') {
            grid[row][col] = '0';
            exploreIsland(row + 1, col);
            exploreIsland(row -1, col);
            exploreIsland(row, col + 1);
            exploreIsland(row, col - 1);
        }
    }

    let islandsCount = 0;
    for(let i = 0; i < m; i++) {
        for(let j = 0; j < n; j++) {
            if(grid[i][j] === '1') {
                islandsCount++;
                exploreIsland(i, j);
            }
        }
    }

    return islandsCount;
}