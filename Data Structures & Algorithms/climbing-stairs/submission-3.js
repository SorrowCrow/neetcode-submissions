class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let prev = 1,
            cur = 1;
        for (let i = 2; i <= n; i++) [prev, cur] = [cur, prev + cur];
        return cur;
    }
}
