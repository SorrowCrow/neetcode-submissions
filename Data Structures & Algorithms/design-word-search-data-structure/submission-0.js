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
    search(word, n = this.root) {
        let node = n;
        for (let i = 0; i < word.length; i++) {
            const num = word.charAt(i);
            if (num === ".") {
                const k = Object.keys(node.children);
                for (let b = 0; b < k.length; b++) {
                    const res = this.search(word.slice(i + 1), node.children[k[b]]);
                    if (res === true) {
                        return true;
                    }
                }
            }
            if (!node.children.hasOwnProperty(num)) {
                return false;
            }
            node = node.children[num];
        }
        return node ? node.endOfWord : false;
    }
}
