class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        const res = [],
            cur = [];

        const findNums = (t, i) => {
            for (let b = i; b < nums.length; b++) {
                const n = nums[b];
                if (n < t) {
                    cur.push(n);
                    findNums(t - n, b);
                    cur.pop();
                } else if (n === t) {
                    cur.push(n);
                    res.push([...cur]);
                    cur.pop();
                }
            }
        };

        findNums(target, 0);
        return res;
    }
}
