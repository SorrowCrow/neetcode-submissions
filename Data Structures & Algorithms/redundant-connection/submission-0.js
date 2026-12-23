class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const parents = {};
        const find = (x) => {
            if (parents.hasOwnProperty(x)) {
                return parents[x] === x ? x : (parents[x] = find(parents[x]));
            } else {
                parents[x] = x;
                return x;
            }
        };

        for(const [a,b] of edges){
            const ra=find(a), rb=find(b);
            if(ra===rb){
                return [a,b]
            }
            parents[ra]=rb;
        }
        return[];
    }
}
