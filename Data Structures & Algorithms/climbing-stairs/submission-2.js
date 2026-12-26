class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        if(n<=3){
            return n
        }
        
        let prev = 2;
        let cur = 3;
        for(let i=4;i<=n;i++){
            let temp =prev+cur;
            prev = cur;
            cur = temp;
        }
        
        return cur;
    }
}