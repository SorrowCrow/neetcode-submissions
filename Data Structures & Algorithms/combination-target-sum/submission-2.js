class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        nums.sort((a,b)=>a-b)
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
                    return;
                }else if(n>t){
                    return;
                }
            }
        };

        findNums(target, 0);
        return res;
    }
}
