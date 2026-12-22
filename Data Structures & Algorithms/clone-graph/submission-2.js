/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        if (!node) return null;
        const clones = new Map([[node, new Node(node.val)]]);
        const stack = [node];

        while (stack.length) {
            const cur = stack.pop();
            for (const n of cur.neighbors) {
                if (!clones.has(n)) {
                    clones.set(n, new Node(n.val));
                    stack.push(n);
                }
                clones.get(cur).neighbors.push(clones.get(n));
            }
        }
        return clones.get(node);
    }
}
