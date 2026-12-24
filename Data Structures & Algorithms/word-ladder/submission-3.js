class Solution {
    /**
     * @param {string} beginWord
     * @param {string} endWord
     * @param {string[]} wordList
     * @return {number}
     */
    ladderLength(beginWord, endWord, wordList) {
        const words = new Set(wordList);
        if (!words.has(endWord)) return 0;

        let queue = [beginWord],
            steps = 1;
        while (queue.length) {
            const next = [];
            for (const word of queue) {
                if (word === endWord) return steps;
                // try every word that differs by exactly one letter
                for (let i = 0; i < word.length; i++) {
                    for (let c = 97; c <= 122; c++) {
                        // 'a' to 'z'
                        const cand = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
                        if (words.has(cand)) {
                            words.delete(cand); // remove it so it's never added again
                            next.push(cand);
                        }
                    }
                }
            }
            queue = next;
            steps++;
        }
        return 0;
    }
}
