class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length === 1) return nums[0];

        const robLine = (start, end) => {
            let prev = 0,
                cur = 0;
            for (let i = start; i <= end; i++) {
                [prev, cur] = [cur, Math.max(cur, prev + nums[i])];
            }
            return cur;
        };

        return Math.max(robLine(0, nums.length - 2), robLine(1, nums.length - 1));
    }
}
