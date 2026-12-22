class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        const R = grid.length,
            C = grid[0].length;
        const dirs = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
        ];
        const queue = [];
        let fresh = 0;

        for (let r = 0; r < R; r++)
            for (let c = 0; c < C; c++) {
                if (grid[r][c] === 2) queue.push([r, c]);
                else if (grid[r][c] === 1) fresh++;
            }

        let minutes = 0,
            head = 0;
        while (head < queue.length && fresh > 0) {
            const levelEnd = queue.length; 
            for (; head < levelEnd; head++) {
                const [cr, cc] = queue[head];
                for (const [dr, dc] of dirs) {
                    const r = cr + dr,
                        c = cc + dc;
                    if (r >= 0 && c >= 0 && r < R && c < C && grid[r][c] === 1) {
                        grid[r][c] = 2;
                        fresh--;
                        queue.push([r, c]);
                    }
                }
            }
            minutes++;
        }
        return fresh === 0 ? minutes : -1;
    }
}
