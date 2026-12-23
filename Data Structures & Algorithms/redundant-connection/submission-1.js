class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);
const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));

        for(const [a,b] of edges){
            const ra=find(a), rb=find(b);
            if(ra===rb){
                return [a,b]
            }
            parent[ra]=rb;
        }
        return[];
    }
}
