// 🧩 Problem: Free Time Intervals

// You are given a list of busy time intervals representing when a person is occupied.
// Each interval is represented as: [start, end]
// Your task is to find all time intervals when the person is free.

const freeTimeIntervals = (intervals) => {
    intervals.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

    const merged = [];

    for(const interval of intervals) {
        const lastMerged = merged[merged.length - 1];
        if(!merged.length || interval[0] > lastMerged[1]) {
            merged.push(interval);
        } else {
            lastMerged[1] = Math.max(interval[1], lastMerged[1]);
        }
    }

    const result = [];

    for(let i = 1; i < merged.length; i++) {
        result.push([merged[i-1][1], merged[i][0]]);
    }

    return result;
}

// Test cases
// Input: busy intervals [start, end]
// Output: free intervals (gaps between busy times after merging)
const testCasesFreeTime = [
    {
        intervals: [[1, 3], [5, 7]],
        expected: [[3, 5]],
        desc: 'Two intervals with gap in between'
    },
    {
        intervals: [[1, 3], [3, 5]],
        expected: [],
        desc: 'Adjacent intervals, no free time'
    },
    {
        intervals: [[1, 5], [2, 4]],
        expected: [],
        desc: 'Overlapping intervals, no gaps'
    },
    {
        intervals: [[1, 3], [6, 8], [10, 12]],
        expected: [[3, 6], [8, 10]],
        desc: 'Multiple gaps between intervals'
    },
    {
        intervals: [[5, 8], [1, 3], [10, 12]],
        expected: [[3, 5], [8, 10]],
        desc: 'Unsorted input, same result'
    },
    {
        intervals: [[1, 10]],
        expected: [],
        desc: 'Single interval, no gaps'
    },
    {
        intervals: [],
        expected: [],
        desc: 'No intervals, no gaps to report'
    },
    {
        intervals: [[1, 3], [2, 5], [7, 10]],
        expected: [[5, 7]],
        desc: 'Overlapping pair then gap'
    },
    {
        intervals: [[1, 2], [3, 4], [5, 6], [7, 8]],
        expected: [[2, 3], [4, 5], [6, 7]],
        desc: 'Many small intervals with gaps'
    },
    {
        intervals: [[1, 5], [2, 3], [4, 8], [10, 12]],
        expected: [[8, 10]],
        desc: 'Nested and overlapping, one gap'
    },
];

testCasesFreeTime.forEach((test, i) => {
    const result = freeTimeIntervals(test.intervals);
    const expected = JSON.stringify(test.expected);
    const got = JSON.stringify(result);
    const status = expected === got ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | Expected: ${expected} | Got: ${got} | ${test.desc}`);
});