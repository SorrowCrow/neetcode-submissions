class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, n) {
        const counts = new Array(26).fill(0);
        for (const t of tasks) counts[t.charCodeAt(0) - 65]++;

        let time = 0;
        while (true) {
            counts.sort((a, b) => b - a);
            if (counts[0] === 0) break;

            let done = 0;
            for (let i = 0; i <= n && i < 26 && counts[i] > 0; i++) {
                counts[i]--;
                done++;
            }

            const remaining = counts.some((c) => c > 0);
            time += remaining ? n + 1 : done;
        }
        return time;
    }
}
