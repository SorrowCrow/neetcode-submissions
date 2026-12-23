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
        const check = (r, c) => {
            if (r < 0 || c < 0 || r >= R || c >= C || board[r][c]==="C" ||board[r][c]==="X") return;
            board[r][c] = "C";
            for (const dir of dirs) {
                check(r + dir[0], c + dir[1]);
            }
            return;
        };

        for (let c = 0; c < C; c++) {
            check(0, c);
            check(R - 1, c);
        }
        for (let r = 1; r < R-1; r++) {
            check(r, 0);
            check(r, C - 1);
        }
        for (let r = 0; r < R; r++)
            for (let c = 0; c < C; c++) {
                if (board[r][c] === "C") board[r][c] = "O"; 
                else if (board[r][c] !== "X") board[r][c] = "X";
            }
    }
}
