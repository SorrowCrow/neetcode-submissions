class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        if(n===1){
            return 1
        }if(n===2){
            return 2;
        }
        let prev = 1;
        let cur = 2;
        for(let i=3;i<=n;i++){
            let temp =prev+cur;
            prev = cur;
            cur = temp;
        }
        
        return cur;
    }
}