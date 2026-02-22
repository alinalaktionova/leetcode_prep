/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
const backspaceCompare = (s, t) => {
    const build = (word) => {
        while(word.includes('#')) {
            const idx = word.indexOf('#');
            word = word.substr(0, idx - 1) + word.substr(idx + 1);
        }
        return word;
    };
    
    return build(s) === build(t);
};