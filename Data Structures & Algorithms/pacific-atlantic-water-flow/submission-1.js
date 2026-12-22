class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        const R = heights.length,
            C = heights[0].length;
        const dirs = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
        ];

        const reach = (starts) => {
            const seen = Array.from({ length: R }, () => new Array(C).fill(false));
            const queue = [];
            for (const [r, c] of starts) {
                if (!seen[r][c]) {
                    seen[r][c] = true;
                    queue.push([r, c]);
                }
            }
            for (let head = 0; head < queue.length; head++) {
                const [r, c] = queue[head];
                for (const [dr, dc] of dirs) {
                    const nr = r + dr,
                        nc = c + dc;
                    if (
                        nr >= 0 &&
                        nc >= 0 &&
                        nr < R &&
                        nc < C &&
                        !seen[nr][nc] &&
                        heights[nr][nc] >= heights[r][c]
                    ) {
                        // uphill or level
                        seen[nr][nc] = true;
                        queue.push([nr, nc]);
                    }
                }
            }
            return seen;
        };

        const pacStarts = [],
            atlStarts = [];
        for (let r = 0; r < R; r++) {
            pacStarts.push([r, 0]);
            atlStarts.push([r, C - 1]);
        }
        for (let c = 0; c < C; c++) {
            pacStarts.push([0, c]);
            atlStarts.push([R - 1, c]);
        }

        const pac = reach(pacStarts),
            atl = reach(atlStarts);
        const res = [];
        for (let r = 0; r < R; r++)
            for (let c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.push([r, c]);
        return res;
    }
}
