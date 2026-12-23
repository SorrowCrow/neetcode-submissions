class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n, edges) {
        if (edges.length !== n - 1) return false;
        const parent = Array.from({ length: n }, (_, i) => i);
        const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));

        for (const [a, b] of edges) {
            const ra = find(a),
                rb = find(b);
            if (ra === rb) return false; // already connected, so this edge makes a cycle
            parent[ra] = rb;
        }
        return true; // n - 1 edges with no cycle means it's connected
    }
}
