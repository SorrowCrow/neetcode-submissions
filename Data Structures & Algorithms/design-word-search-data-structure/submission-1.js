class Node {
    constructor(endOfWord = false) {
        this.endOfWord = endOfWord;
        this.children = {};
    }
}

class WordDictionary {
    constructor() {
        this.root = new Node();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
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
        return this.#dfs(word, 0, this.root);
    }

    #dfs(word, i, node) {
        for (; i < word.length; i++) {
            const ch = word[i];
            if (ch === ".") {
                for (const child of Object.values(node.children)) {
                    if (this.#dfs(word, i + 1, child)) return true;
                }
                return false;
            }
            node = node.children[ch];
            if (!node) return false;
        }
        return node.endOfWord;
    }
}
