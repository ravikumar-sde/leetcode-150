class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const seen = new Map();
        for(let i=0; i<strs.length; i++) {
            const arr = new Array(26).fill(0); // store zero a every index every index represents the alphabet from a-z

            for(const char of strs[i]) {
                const index = char.charCodeAt(0) - 97; //ASCII value of char and finding the correct index 
                arr[index]++; // change to +1
            }

            const key = arr.join(',');

            if(!seen.has(key)) {
                seen.set(key, []);
            }

            seen.get(key).push(strs[i]);
        }

        return Array.from(seen.values());
    }
}