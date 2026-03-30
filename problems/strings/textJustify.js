const fullJustify = (words, maxWidth) => {
    let lineLetters = 0;
    let currLineWords = [];
    const result = [];

    for(const word of words) {
        if(lineLetters + word.length + currLineWords.length > maxWidth) {
            result.push(justifyLine(currLineWords, lineLetters, maxWidth, false));
            lineLetters = 0;
            currLineWords = [];
        }
        currLineWords.push(word);
        lineLetters += word.length;
    }

    result.push(justifyLine(currLineWords, lineLetters, maxWidth, true));

    return result;
};

const justifyLine = (words, lineLetters, maxWidth, isLastLine) => {
    if(isLastLine || words.length === 1) {
        let line = words.join(" ");
        line += " ".repeat(maxWidth - line.length);
        return line;
    }

    const gaps = words.length - 1;
    const totalSpaces = maxWidth - lineLetters;
    const baseSpacesCount = Math.floor(totalSpaces/gaps);
    let extraSpacesCount = totalSpaces%gaps;
    let line = "";

    for(let i = 0; i < words.length - 1; i++) {
        line += words[i];
        line += " ".repeat(baseSpacesCount);

        if(extraSpacesCount > 0) {
            extraSpacesCount -= 1;
            line += " ";
        }
    }

    line += words[words.length - 1];

    return line;
}