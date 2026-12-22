class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        const R = grid.length,
            C = grid[0].length;
        const dirs = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];
        let max = 0;

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (grid[r][c] !== 1) continue;

                let count = 1;
                grid[r][c] = "#";
                const queue = [[r, c]];
                for (let head = 0; head < queue.length; head++) {
                    const [cr, cc] = queue[head];
                    for (const [dr, dc] of dirs) {
                        const nr = cr + dr,
                            nc = cc + dc;
                        if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] === 1) {
                            count++;
                            grid[nr][nc] = "#";
                            queue.push([nr, nc]);
                        }
                    }
                }
                max = Math.max(count, max);
            }
        }

        return max;
    }
}
