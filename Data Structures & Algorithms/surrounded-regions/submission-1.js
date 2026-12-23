class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        const dirs = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
        ];
        const R = board.length,
            C = board[0].length;
        let checkedBoard = Array.from({ length: R }, () => new Array(C).fill(false));
        const check = (r, c) => {
            if (r < 0 || c < 0 || r >= R || c >= C || checkedBoard[r][c] ||board[r][c]==="X") return;
            checkedBoard[r][c] = true;
            for (const dir of dirs) {
                check(r + dir[0], c + dir[1]);
            }
            return;
        };

        for (let c = 0; c < C; c++) {
            if (checkedBoard[0][c]) continue;
            check(0, c);
            if (checkedBoard[R - 1][c]) continue;
            check(R - 1, c);
        }
        for (let r = 1; r < R-1; r++) {
            if (checkedBoard[r][0]) continue;
            check(r, 0);
            if (checkedBoard[r][C - 1]) continue;
            check(r, C - 1);
        }
        for (let r = 0; r < R; r++)
            for (let c = 0; c < C; c++) {
                if (checkedBoard[r][c]) continue;
                else if (board[r][c] !== "X") board[r][c] = "X";
            }
    }
}
