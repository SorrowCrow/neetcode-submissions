class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    foreignDictionary(words) {
        // 1. every letter is a node; adj.get(x) = letters that come after x
        const adj = new Map();
        for (const w of words) for (const ch of w) if (!adj.has(ch)) adj.set(ch, new Set());

        // 2. one rule per adjacent pair of words
        for (let i = 0; i < words.length - 1; i++) {
            const a = words[i],
                b = words[i + 1];
            const len = Math.min(a.length, b.length);
            let j = 0;
            while (j < len && a[j] === b[j]) j++; // skip the shared prefix
            if (j === len) {
                if (a.length > b.length) return ""; // "abc" before "ab" is impossible
                continue; // e.g. "ab" before "abc": no rule
            }
            adj.get(a[j]).add(b[j]); // a[j] comes before b[j]
        }

        // 3. Kahn's algorithm, as in Course Schedule II
        const needCount = new Map();
        for (const ch of adj.keys()) needCount.set(ch, 0);
        for (const outs of adj.values())
            for (const ch of outs) needCount.set(ch, needCount.get(ch) + 1);

        const queue = [...adj.keys()].filter((ch) => needCount.get(ch) === 0);
        for (let head = 0; head < queue.length; head++) {
            for (const next of adj.get(queue[head])) {
                needCount.set(next, needCount.get(next) - 1);
                if (needCount.get(next) === 0) queue.push(next);
            }
        }
        return queue.length === adj.size ? queue.join("") : ""; // letters left over = cycle
    }
}
