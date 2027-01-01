class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        let prev2 = 1; // dp[i-2], starting as dp[0]
        let prev1 = s[0] === "0" ? 0 : 1; // dp[i-1], starting as dp[1]

        for (let i = 2; i <= s.length; i++) {
            let cur = 0;
            if (s[i - 1] !== "0") cur += prev1; // one digit
            const two = Number(s.slice(i - 2, i));
            if (two >= 10 && two <= 26) cur += prev2; // two digits
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}
