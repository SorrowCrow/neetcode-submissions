class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const R = board.length,
            C = board[0].length;

        const dfs = (r, c, i) => {
            if (i === word.length) return true; // matched every character
            if (r < 0 || c < 0 || r >= R || c >= C) return false;
            if (board[r][c] !== word[i]) return false; // wrong letter or already used ('#')

            const ch = board[r][c];
            board[r][c] = "#"; // mark as used on this path
            const found =
                dfs(r + 1, c, i + 1) ||
                dfs(r - 1, c, i + 1) ||
                dfs(r, c + 1, i + 1) ||
                dfs(r, c - 1, i + 1);
            board[r][c] = ch; // undo the mark
            return found;
        };

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) {
                if (dfs(r, c, 0)) return true;
            }
        }
        return false;
    }
}
