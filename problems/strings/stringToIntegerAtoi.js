const myAtoi = (s) => {
    // we should skip spaces first
    // decide which sign we have
    // build the number

    const INT_MAX = Math.pow(2, 31) - 1;
    const INT_MIN = -Math.pow(2, 31);

    let result = 0;
    let sign = 1;

    let i = 0;
    while(i < s.length && s[i] === " ") {
        i++;
    }
    
    if(s[i] === '-' || s[i] === '+') {
        if(s[i] === '-') sign = -1;
        i++;
    }

    while(i < s.length && s[i] >= '0' && s[i] <= '9') {
        const num = Number(s[i]);

        // Before appending a new digit, I check whether multiplying the current result by 10 
        // would exceed the 32-bit integer limit. If the result is already greater than INT_MAX/10, 
        // or equal to it but the next digit exceeds 7, then adding the digit would cause overflow.
        if(result > Math.floor(INT_MAX/10) || (result === Math.floor(INT_MAX/10) && num > 7)) {
            return sign === -1 ? INT_MIN : INT_MAX;
        }

        // 👉 This can overflow beyond 32-bit integer limits that's why we do checks ABOVE
        result = result*10 + num;
        i++;
    }

    return result*sign;
};