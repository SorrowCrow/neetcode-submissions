class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n) {
        const res = [];
        const board = Array.from({ length: n }, () => new Array(n).fill("."));
        const cols = new Set(),
            diag = new Set(),
            anti = new Set();

        const dfs = (r) => {
            if (r === n) {
                res.push(board.map((row) => row.join("")));
                return;
            }
            for (let c = 0; c < n; c++) {
                if (cols.has(c) || diag.has(r - c) || anti.has(r + c)) continue;

                cols.add(c);
                diag.add(r - c);
                anti.add(r + c); 
                board[r][c] = "Q";

                dfs(r + 1);

                cols.delete(c);
                diag.delete(r - c);
                anti.delete(r + c); 
                board[r][c] = ".";
            }
        };

        dfs(0);
        return res;
    }
}
