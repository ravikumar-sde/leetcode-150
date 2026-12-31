class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = new Map();

        for(const num of nums) {
            if(!count.has(num)) {
                count.set(num, 1);    
            }

            count.set(num, count.get(num) + 1);
        }

        const sorted = [...count].sort((a, b) => b[1] - a[1]);
        return sorted.slice(0, k).map(item => item[0]);
    }
}
