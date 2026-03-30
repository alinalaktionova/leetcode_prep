class RLEIterator {
    constructor(encoding) {
        this.encoding = encoding;
        this.currCountIdx = 0; // keep only index for counter of each element
    }
    next(n) {
        let elToConsume = n;
        while(this.currCountIdx < this.encoding.length) {
            const currCount = this.encoding[this.currCountIdx];
            const currValue = this.encoding[this.currCountIdx + 1];
            if(elToConsume > currCount) {
                elToConsume -= currCount;
                this.currCountIdx += 2;
            } else {
                this.encoding[this.currCountIdx] -= elToConsume;
                return currValue;
            }
        }
        return -1;
    }
}; 