class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        nums.sort((a,b)=>a-b);
        const res = [],
            cur = [];

        const traverse = (start) => {
            res.push([...cur]);
            for (let i = start; i < nums.length; i++) {
                if (i > start && nums[i] === nums[i - 1]) continue;
                cur.push(nums[i]);
                traverse(i + 1);
                cur.pop();
            }
        };

        traverse(0);

        return res;
    }
}
