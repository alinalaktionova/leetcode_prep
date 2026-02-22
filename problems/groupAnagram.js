// Given an array of strings strs, group the anagrams together. You can return the answer in any order.

const groupAnagram = (strs) => {
    const map = new Map();

    for(const word of strs) {
        const sortedWord = word.split('').sort().join('');
        if(map.has(sortedWord)) {
            map.get(sortedWord).push(word);
        } else {
            map.set(sortedWord, [word]);
        }
    }

    return [...map.values()];
}