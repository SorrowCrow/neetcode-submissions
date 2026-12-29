class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        let rob1 = 0,
            rob2 = 0,
            rob3 = 0,
            rob4 = 0;
            if(nums.length===1){
                return nums[0]
            }
        for (let i = 0; i < nums.length; i++) {
            let temp = rob2;

            if (i < nums.length - 1) {
                rob2 = Math.max(nums[i] + rob1, rob2);
                rob1 = temp;
            }
            if (i > 0) {
                temp = rob4;
                rob4 = Math.max(nums[i] + rob3, rob4);
                rob3 = temp;
            }
        }

        return Math.max(rob1, rob2, rob3, rob4);
    }
}
