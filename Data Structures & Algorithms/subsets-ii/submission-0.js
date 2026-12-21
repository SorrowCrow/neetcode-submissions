class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        const res = new Set([JSON.stringify([])]), cur = [];

        const traverse=(i)=>{
            cur.push(nums[i]);
            res.add(JSON.stringify([...cur].sort((a,b)=>a-b)));
            if(i===nums.length-1){
                return;
            }
            traverse(i+1);
            cur.pop();
            cur.pop();
            traverse(i+1);
        }

        traverse(0);

        return [...res].map((arr)=>JSON.parse(arr));
    }
}
