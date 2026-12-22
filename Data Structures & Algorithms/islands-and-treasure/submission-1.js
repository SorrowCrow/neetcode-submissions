class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
    const R = grid.length, C = grid[0].length, INF = 2147483647;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const queue = [];

    for (let r = 0; r < R; r++)
        for (let c = 0; c < C; c++)
            if (grid[r][c] === 0) queue.push([r, c]);   // every treasure is a starting point

    for (let head = 0; head < queue.length; head++) {
        const [r, c] = queue[head];
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] === INF) {
                grid[nr][nc] = grid[r][c] + 1;              // reached first, so this is the shortest
                queue.push([nr, nc]);
            }
        }
    }
}
}
