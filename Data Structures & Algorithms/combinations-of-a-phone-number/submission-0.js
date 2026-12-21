class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        if (!digits.length) return []; 

        const obj = {
            2: "abc",
            3: "def",
            4: "ghi",
            5: "jkl",
            6: "mno",
            7: "pqrs",
            8: "tuv",
            9: "wxyz",
        };
        const res = [],
            cur = [];

        const dfs = (i) => {
            if (i === digits.length) {
                res.push(cur.join(""));
                return;
            }
            for (const c of obj[digits[i]]) {
                cur.push(c);
                dfs(i + 1);
                cur.pop();
            }
        };

        dfs(0);
        return res;
    }
}
