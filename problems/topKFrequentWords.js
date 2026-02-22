/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
const topKFrequentWords = (words, k) => {
    const wordsMap = new Map();
    for(let word of words) {
        wordsMap.set(word, (wordsMap.get(word) || 0) + 1);
    }

    const result = [...wordsMap.entries()].sort((a, b) => {
        console.log(a[0]);
        if(a[1] !== b[1]) return b[1] - a[1];
        return a[0].localeCompare(b[0]);
    }).map(entry => entry[0]);

    return result.slice(0, k);
};