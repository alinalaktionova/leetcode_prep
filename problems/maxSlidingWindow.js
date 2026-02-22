const maxSlidingWindow = (nums, k) => {
    if(k == 1) {
        return nums;
    }

    const result = [];
    const deq = [];

    for(let i = 0; i < k; i++) {
        while(deq.length && nums[i] >= nums[deq[deq.length - 1]]) {
            deq.pop();
        }
        deq.push(i);
    }

    result.push(nums[deq[0]]);

    for(let i = k; i < nums.length; i++) {
        const startWindow = i - k + 1;
        if(deq[0] < startWindow) {
            deq.shift();
        }

        while(nums[i] >= nums[deq[deq.length - 1]]) {
            deq.pop();
        }
        deq.push(i);
        result.push(nums[deq[0]]);
    }
    return result;
};