/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root) {
        const out = [];
        const queue = [root];
        let head = 0;                      
        while (head < queue.length) {
            const n = queue[head++];
            if (!n) { out.push("null"); continue; }
            out.push(n.val);
            queue.push(n.left, n.right);
        }
        return out.join(",");
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        const vals = data.split(",");
        if (vals[0] === "null") return null;

        const root = new TreeNode(Number(vals[0]));
        const queue = [root];
        let head = 0, i = 1;

        while (head < queue.length) {
            const node = queue[head++];
            // the next two values in the string are always this node's children
            const l = vals[i++];
            if (l !== undefined && l !== "null") {
                node.left = new TreeNode(Number(l));
                queue.push(node.left);
            }
            const r = vals[i++];
            if (r !== undefined && r !== "null") {
                node.right = new TreeNode(Number(r));
                queue.push(node.right);
            }
        }
        return root;
    }
}
