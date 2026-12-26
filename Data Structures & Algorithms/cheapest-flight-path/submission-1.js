class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n, flights, src, dst, k) {
        let prices = new Array(n).fill(Infinity);
        prices[src] = 0;

        for (let i = 0; i <= k; i++) {
            // k stops = k + 1 flights = k + 1 rounds
            const next = [...prices]; // copy: this round's results go here
            for (const [from, to, price] of flights) {
                if (prices[from] === Infinity) continue; // can't reach `from` yet
                next[to] = Math.min(next[to], prices[from] + price);
            }
            prices = next;
        }
        return prices[dst] === Infinity ? -1 : prices[dst];
    }
}
