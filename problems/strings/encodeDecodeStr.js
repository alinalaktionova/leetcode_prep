const encode = (strs) => {
    let result = "";

    for(const str of strs) {
        result += str.length + "#" + str;
    }
    
    return result;
};

/**
 * Decodes a single string to a list of strings.
 *
 * @param {string} s
 * @return {string[]}
 */
const decode = (s) => {
    const result = [];
    let i = 0;
    
    while(i < s.length) {
        let lengthStr = "";

        while(s[i] !== "#") {
            lengthStr += s[i];
            i++;
        }
        i++; //slip "#"
        const length = Number(lengthStr);

        result.push(s.slice(i, i + length));
        i += length;
    }

    return result;
};