class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {

        let length = 0;
        const map = new Map();
        let left = 0;
        let right = 0;

        if (s.length <= 0) return 0;

        for (let i = 0; i < s.length; i++) {
            if (map.has(s[i])) {
                left = Math.max(left, map.get(s[i]) + 1);
            }
            map.set(s[i], i)
            right = i;

            if (length < (map.get(s[right]) - map.get(s[left])) + 1) {
                length = (map.get(s[right]) - map.get(s[left])) + 1
            }
        }
        return length;

    }

}
