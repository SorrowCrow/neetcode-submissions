class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        const res = [];

        const dfs = (s, open, close) => {
            if (s.length === 2 * n) {
                res.push(s);
                return;
            }
            if (open < n) dfs(s + "(", open + 1, close);
            if (close < open) dfs(s + ")", open, close + 1);
        };

        dfs("", 0, 0);
        return res;
    }
}
