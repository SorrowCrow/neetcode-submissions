class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    partition(s) {
        const res = [],
            cur = [];

        const isPal = (l, r) => {
            while (l < r) {
                if (s[l++] !== s[r--]) return false;
            }
            return true;
        };

        const dfs = (start) => {
            if (start === s.length) {
                res.push([...cur]);
                return;
            }
            for (let end = start; end < s.length; end++) {
                if (!isPal(start, end)) continue; 
                cur.push(s.slice(start, end + 1));
                dfs(end + 1);
                cur.pop();
            }
        };

        dfs(0);
        return res;
    }
}
