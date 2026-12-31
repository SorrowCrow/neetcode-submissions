class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        let count = 0;

        const palindrome = (l, r) => {
            while (l >= 0 && r < s.length && s[l] === s[r]) {
                count++;
                r++;
                l--;
            }
        };

        for (let i = 0; i < s.length; i++) {
            palindrome(i, i);
            if (i + 1 < s.length) {
                palindrome(i, i + 1);
            }
        }

        return count;
    }
}
