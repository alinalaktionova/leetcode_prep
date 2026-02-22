/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
const topKFrequent = (nums, k) => {
    const freqMap = new Map();
    for(const el of nums) {
        freqMap.set(el, (freqMap.get(el) || 0) + 1);
    }
    const sortedArray = [...freqMap.entries()].sort((a, b) => b[1] - a[1]);
    return sortedArray.slice(0, k).map(([num]) => num);
};