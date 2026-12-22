class Node {
    constructor() {
        this.children = {};
        this.word = null; // store the full word here instead of a boolean
    }
}

class Solution {
    findWords(board, words) {
        // 1. build a trie from all the words
        const root = new Node();
        for (const w of words) {
            let node = root;
            for (const ch of w) node = node.children[ch] ??= new Node();
            node.word = w;
        }

        const R = board.length,
            C = board[0].length,
            res = [];

        // 2. one DFS that walks the grid and the trie together
        const dfs = (r, c, parent) => {
            const ch = board[r][c];
            const node = parent.children[ch];
            if (!node) return; // no word continues this way ('#' is never a key)

            if (node.word) {
                res.push(node.word);
                node.word = null; // don't record it twice
            }

            board[r][c] = "#"; // mark as used
            if (r > 0) dfs(r - 1, c, node);
            if (r < R - 1) dfs(r + 1, c, node);
            if (c > 0) dfs(r, c - 1, node);
            if (c < C - 1) dfs(r, c + 1, node);
            board[r][c] = ch; // undo

            // 3. remove trie nodes that have nothing left to find
            if (!node.word && Object.keys(node.children).length === 0) {
                delete parent.children[ch];
            }
        };

        for (let r = 0; r < R; r++) {
            for (let c = 0; c < C; c++) dfs(r, c, root);
        }
        return res;
    }
}
