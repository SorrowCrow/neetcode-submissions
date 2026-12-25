class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points) {
        const n = points.length;

        // cost of a direct connection between point i and point j
        const cost = (i, j) =>
            Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);

        // best[v] = cheapest known way to connect point v to the group
        const best = new Array(n).fill(Infinity);
        // done[v] = is point v already in the group?
        const done = new Array(n).fill(false);

        best[0] = 0; // start the group with point 0, which costs nothing
        let total = 0;

        for (let round = 0; round < n; round++) {
            // 1. find the point outside the group that's cheapest to connect
            let u = -1;
            for (let i = 0; i < n; i++) {
                if (!done[i] && (u === -1 || best[i] < best[u])) u = i;
            }

            // 2. connect it: pay its cost, put it in the group
            done[u] = true;
            total += best[u];

            // 3. u is in the group now, so every outside point
            //    could also connect to u. Keep whichever is cheaper.
            for (let v = 0; v < n; v++) {
                if (!done[v]) best[v] = Math.min(best[v], cost(u, v));
            }
        }

        return total;
    }
}
