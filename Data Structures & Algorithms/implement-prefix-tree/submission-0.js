class Node {
    constructor(endOfWord = false) {
        this.endOfWord = endOfWord;
        this.children = Array.from({ length: 26 }).fill(null);
    }
}

class PrefixTree {
    constructor() {
        this.root = new Node();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let node = this.root;
        for (let i = 0; i < word.length; i++) {
            const num = word.charCodeAt(i) - 97;
            if (!node.children[num]) {
                const newNode = new Node();
                node.children[num] = newNode;
            }
            node = node.children[num];
        }
        node.endOfWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let node = this.root;
        for (let i = 0; i < word.length; i++) {
            const num = word.charCodeAt(i) - 97;
            if (!node.children[num]) {
                return false;
            }
            node = node.children[num];
        }
        if (node.endOfWord) {
            return true;
        }
        return false;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let node = this.root;
        for (let i = 0; i < prefix.length; i++) {
            const num = prefix.charCodeAt(i) - 97;
            if (!node.children[num]) {
                return false;
            }
            node = node.children[num];
        }
        return true;
    }
}
