class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const res = [],
            cur = [];
        const used = new Array(nums.length).fill(false);

        const dfs = () => {
            if (cur.length === nums.length) {
                res.push([...cur]);
                return;
            }
            for (let i = 0; i < nums.length; i++) {
                if (used[i]) continue;
                used[i] = true; // choose
                cur.push(nums[i]);
                dfs(); // explore
                cur.pop(); // unchoose
                used[i] = false;
            }
        };

        dfs();
        return res;
    }
}
