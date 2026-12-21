class Node {
    constructor(endOfWord = false) {
        this.endOfWord = endOfWord;
        this.children = {};
    }
}

class PrefixTree {
    constructor() {
        this.root = new Node();
    }

    #find(word) {
        let node = this.root;
        for (let i = 0; i < word.length; i++) {
            const num = word.charAt(i);
            if (!node.children.hasOwnProperty(num)) {
                return null;
            }
            node = node.children[num];
        }
        return node;
    }
    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let node = this.root;
        for (let i = 0; i < word.length; i++) {
            const num = word.charAt(i);
            if (!node.children.hasOwnProperty(num)) {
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
        const node = this.#find(word);
        return node ? node.endOfWord : false;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        return !!this.#find(prefix);
    }
}
