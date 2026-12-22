class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        const R = grid.length,
            C = grid[0].length;
        const dirs = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];
        let count = 0;

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (grid[r][c] !== "1") continue;

                count++; 
                grid[r][c] = "#";
                const queue = [[r, c]];
                for (let head = 0; head < queue.length; head++) {
                    const [cr, cc] = queue[head];
                    for (const [dr, dc] of dirs) {
                        const nr = cr + dr,
                            nc = cc + dc;
                        if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] === "1") {
                            grid[nr][nc] = "#";
                            queue.push([nr, nc]);
                        }
                    }
                }
            }
        }
        return count;
    }
}
