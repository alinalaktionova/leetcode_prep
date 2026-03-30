

const decodeString = (s) => {
    const stack = [];
    const isNum = (char) => char >= '0' && char <= '9';
    const getCounter = (stack) => {
        let ans = [];
        while(isNum(stack[stack.length - 1])) {
            ans.push(stack.pop());
        }
        return Number(ans.reverse().join(''));
    }
    
    const getInnerString = (stack) => {
        let ans = [];
        while(stack[stack.length - 1] !== '[') {
            ans.push(stack.pop());
        }
        stack.pop();
        console.log(ans)
        return ans.reverse().join('');
    }
    
    for(let char of s) {
        if(char === ']') {
            const decoded = getInnerString(stack);
            const counter = getCounter(stack);
            const repeatedStr = decoded.repeat(counter);
            stack.push(repeatedStr);
        } else {
            stack.push(char);
        }
    }

    return stack.join('');
};