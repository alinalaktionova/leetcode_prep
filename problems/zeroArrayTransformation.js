/**
 * You are given an integer array nums of length n and a 2D array queries, where queries[i] = [li, ri].

For each queries[i]:

Select a subset of indices within the range [li, ri] in nums.
Decrement the values at the selected indices by 1.
A Zero Array is an array where all elements are equal to 0.

Return true if it is possible to transform nums into a Zero Array after processing all the queries sequentially, otherwise return false.
 */

const isZeroArray = (nums, queries) => {
    const diffArray = new Array(nums.length + 1).fill(0);

    for(const [l, r] of queries) {
        diffArray[l] += 1;
        if(r + 1 <= diffArray.length) {
            diffArray[r + 1] -= 1;
        }
    }

    let prefixSum = 0;

    for(let i = 0; i < nums.length; i++) {
        prefixSum += diffArray[i];
        if(nums[i] > prefixSum) {
            return false;
        }
    }

    return true;
}