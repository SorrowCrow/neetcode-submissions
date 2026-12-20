class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        const arr = [], cur = [];
        
        candidates.sort((a,b)=>a-b);
        console.log(candidates)

        const findNum = (t,i=0)=>{
            for(let b = i; b<candidates.length;b++){
                const n = candidates[b];
                if(n<t){
                    cur.push(n);
                    findNum(t-n, b+1);
                    cur.pop();
                    while(b+1<candidates.length&&candidates[b+1]===n){
                        b++;
                    }
                } else if(n===t){
                    cur.push(n);
                    arr.push([...cur]);
                    cur.pop();
                    return;
                }else {
                    return;
                }
            }    
        }
        
        findNum(target);
        
        return arr;
    }
}
