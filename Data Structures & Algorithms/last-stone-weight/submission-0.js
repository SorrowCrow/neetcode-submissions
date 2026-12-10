class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        stones.sort((a, b) => a - b);
        while (stones.length > 1) {
            const s1 = stones.pop();
            const s2 = stones.pop();
            if (s1 > s2) {
                stones.push(s1 - s2);
                stones.sort((a, b) => a - b);
            }
        }
        return stones.length === 0 ? 0 : stones[0];
    }
}
