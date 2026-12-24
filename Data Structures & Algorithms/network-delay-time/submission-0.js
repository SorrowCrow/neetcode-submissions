class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times, n, k) {
        const adj = Array.from({ length: n + 1 }, () => []);
        for (const [u, v, t] of times) adj[u].push([v, t]);

        const dist = new Map(); // node → final shortest time
        const heap = new MinPriorityQueue((e) => e[0]); // entries are [time, node]
        heap.enqueue([0, k]);

        while (!heap.isEmpty()) {
            const [time, node] = heap.dequeue();
            if (dist.has(node)) continue; // already finalized with a smaller time
            dist.set(node, time);
            for (const [next, t] of adj[node]) {
                if (!dist.has(next)) heap.enqueue([time + t, next]);
            }
        }

        return dist.size === n ? Math.max(...dist.values()) : -1;
    }
}
