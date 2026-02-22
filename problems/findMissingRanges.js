// You are given an inclusive range [lower, upper] and a sorted unique integer array nums, where all elements are within the inclusive range.
// A number x is considered missing if x is in the range [lower, upper] and x is not in nums.
// Return the shortest sorted list of ranges that exactly covers all the missing numbers. That is, no element of nums is included in any of the ranges, and each missing number is covered by one of the ranges.

const findMissingRanges = (nums, lower, upper) => {
    const result = [];
    let prev = lower - 1;

    for(let i = 0; i <= nums.length; i++) {
        let curr = nums[i];
        if(i === nums.length) {
            curr = upper + 1;
        }

        if(curr - prev > 1) {
            result.push([prev + 1, curr - 1]);
        }
        prev = curr;

    }

    return result;
}

// Test cases
const missingRangesTestCases = [
    {
        name: 'Case 1: Basic gaps',
        nums: [0, 1, 3, 50, 75],
        lower: 0,
        upper: 99,
        expected: [[2, 2], [4, 49], [51, 74], [76, 99]]
    },
    {
        name: 'Case 2: Empty array',
        nums: [],
        lower: 1,
        upper: 1,
        expected: [[1, 1]]
    },
    {
        name: 'Case 3: Empty array with range',
        nums: [],
        lower: -3,
        upper: 3,
        expected: [[-3, 3]]
    },
    {
        name: 'Case 4: No missing numbers',
        nums: [1, 2, 3, 4, 5],
        lower: 1,
        upper: 5,
        expected: []
    },
    {
        name: 'Case 5: Missing at start',
        nums: [5, 6, 7],
        lower: 0,
        upper: 7,
        expected: [[0, 4]]
    },
    {
        name: 'Case 6: Missing at end',
        nums: [0, 1, 2],
        lower: 0,
        upper: 5,
        expected: [[3, 5]]
    },
    {
        name: 'Case 7: Single missing number',
        nums: [1, 3],
        lower: 1,
        upper: 3,
        expected: [[2, 2]]
    },
    {
        name: 'Case 8: Negative numbers',
        nums: [-5, -3, 0, 2],
        lower: -6,
        upper: 3,
        expected: [[-6, -6], [-4, -4], [-2, -1], [1, 1], [3, 3]]
    }
];

for (const tc of missingRangesTestCases) {
    const result = findMissingRanges(tc.nums, tc.lower, tc.upper);
    const passed = JSON.stringify(result) === JSON.stringify(tc.expected);
    console.log(`${tc.name}: ${passed ? 'PASSED' : 'FAILED'}`);
    if (!passed) {
        console.log(`  Input:    nums=[${tc.nums}], lower=${tc.lower}, upper=${tc.upper}`);
        console.log(`  Expected: ${JSON.stringify(tc.expected)}`);
        console.log(`  Got:      ${JSON.stringify(result)}`);
    }
}