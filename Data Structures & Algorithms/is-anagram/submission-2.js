class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;

        const sMap = new Map();
        for(let i=0; i < s.length; i++) {
            const char = s[i];
            if(sMap.has(char)) {
                sMap.set(char, sMap.get(char) + 1)
            } else {
                sMap.set(char, 1)
            }
        }

        for(let i=0; i < t.length; i++) {
            const char = t[i];
            if(!sMap.has(char) || sMap.get(char) === 0) {
                return false
            }

            sMap.set(char, sMap.get(char) - 1);
        }

        return true;
    }
}
