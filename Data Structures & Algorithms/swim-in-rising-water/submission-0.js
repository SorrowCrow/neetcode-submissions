class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    swimInWater(grid) {
        const n = grid.length;
        const dirs = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
        ];
        const seen = Array.from({ length: n }, () => new Array(n).fill(false));

        // lowest cell comes out first
        const heap = new MinPriorityQueue(([a, b]) => grid[a][b]);
        heap.enqueue([0, 0]);
        seen[0][0] = true;
        let t = 0;

        while (!heap.isEmpty()) {
            const [a, b] = heap.dequeue();
            t = Math.max(t, grid[a][b]); // wait for the water if needed

            if (a === n - 1 && b === n - 1) return t; // reached the end

            for (const [da, db] of dirs) {
                const x = a + da,
                    y = b + db;
                if (x < 0 || y < 0 || x >= n || y >= n || seen[x][y]) continue;
                seen[x][y] = true;
                heap.enqueue([x, y]);
            }
        }
    }
}
