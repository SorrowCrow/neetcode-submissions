class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {

        const pre = Array.from({ length: numCourses }, () => []);
        for (const [a, b] of prerequisites) pre[a].push(b);

        const state = new Array(numCourses).fill(0); // 0 = new, 1 = visiting, 2 = done
        const order = [];
        const dfs = (c) => {
            if (state[c] === 1) return false; // back on the current path, so it's a cycle
            if (state[c] === 2) return true; // already known to be fine
            state[c] = 1;
            for (const p of pre[c]) {
                if (!dfs(p)) return false;
            }
            state[c] = 2; // all prerequisites are OK
            order.push(c);
            return true;
        };

        for (let c = 0; c < numCourses; c++) {
            if (!dfs(c)) return [];
        }
        return order;
    }
}
