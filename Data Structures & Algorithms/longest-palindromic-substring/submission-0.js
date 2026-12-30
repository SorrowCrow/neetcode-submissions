class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        let start = 0,
            len = 0;

        const expand = (l, r) => {
            while (l >= 0 && r < s.length && s[l] === s[r]) {
                l--;
                r++;
            }
            // the loop stops one step past the palindrome on each side,
            // so it covers s[l+1 .. r-1], which has length r - l - 1
            if (r - l - 1 > len) {
                len = r - l - 1;
                start = l + 1;
            }
        };

        for (let i = 0; i < s.length; i++) {
            expand(i, i); // odd-length palindromes
            expand(i, i + 1); // even-length palindromes
        }
        return s.slice(start, start + len);
    }
}
