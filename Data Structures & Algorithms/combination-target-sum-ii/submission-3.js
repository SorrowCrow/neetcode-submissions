class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        const arr = [],
            cur = [];

        candidates.sort((a, b) => a - b);

        const findNum = (t, i = 0) => {
            for (let b = i; b < candidates.length; b++) {
                if (b > i && candidates[b] === candidates[b - 1]) continue; 
                const n = candidates[b];
                if (n > t) return;
                cur.push(n);
                if (n === t) arr.push([...cur]);
                else findNum(t - n, b + 1);
                cur.pop();
            }
        };

        findNum(target);

        return arr;
    }
}
