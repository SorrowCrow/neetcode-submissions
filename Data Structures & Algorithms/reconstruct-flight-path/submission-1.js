class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets) {
        const adj = {};
        for (const [from, to] of tickets) (adj[from] ??= []).push(to);
        for (const k in adj) adj[k].sort().reverse(); // reversed, so pop() gives the smallest

        const res = [];
        const visit = (airport) => {
            const dests = adj[airport];
            while (dests && dests.length) visit(dests.pop()); // use tickets, smallest first
            res.push(airport); // add it only after it's stuck
        };

        visit("JFK");
        return res.reverse();
    }
}
