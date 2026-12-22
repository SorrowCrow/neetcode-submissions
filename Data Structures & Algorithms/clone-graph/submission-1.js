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
        if (!node) {
            return null;
        }
        const root = new Node(node.val);
        const obj = { [node.val]: root };
        let stack = [node];

        while (stack.length) {
            const node = stack.pop();

            node.neighbors.forEach((n) => {
                if (!obj.hasOwnProperty(n.val)) {
                    obj[n.val] = new Node(n.val);
                    stack.push(n);
                }
                obj[node.val].neighbors.push(obj[n.val]);
            });
        }
        return root;
    }
}
