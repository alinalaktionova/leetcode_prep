const mostCommonWord = (paragraph, banned) => {
    const map = new Map();
    const bannedSet = new Set(banned.map(w => w.toLowerCase()));

    const words = paragraph.toLowerCase().match(/[a-z]+/g) || [];

    for(let word of words) {
        if(!bannedSet.has(word)) {
            map.set(word, (map.get(word) || 0) + 1);
        }
    }

    let maxWord = '';
    let maxCount = 0;

    for (const [word, count] of map.entries()) {
        if (count > maxCount) {
            maxCount = count;
            maxWord = word;
        }
    }

    return maxWord;
};