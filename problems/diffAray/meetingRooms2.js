
// Given an array of meeting time intervals intervals where intervals[i] = [starti, endi], return the minimum number of conference rooms required.

const minMeetingRooms = (intervals) => {
    const diffArray = [];

    for(const [start, end] of intervals) {
        diffArray.push([start, 1]);
        diffArray.push([end, -1]);
    }

    diffArray.sort((a, b) => {
        if(a[0] !== b[0]) {
            return a[0] - b[0]
        } 
        return a[1] - b[1];
    });

    let prefixSum = 0;
    let roomCount = 0;

    for(const [_, delta] of diffArray) {
        prefixSum += delta;
        roomCount = Math.max(prefixSum, roomCount);
    }

    return roomCount;
}

// Test cases
const testCasesMeetingRooms = [
    { intervals: [[0, 30], [5, 10], [15, 20]], expected: 2, desc: 'Two overlapping meetings' },
    { intervals: [[7, 10], [2, 4]], expected: 1, desc: 'No overlap' },
    { intervals: [[1, 5], [2, 6], [3, 7], [4, 8]], expected: 4, desc: 'All overlap' },
    { intervals: [[1, 10], [2, 3], [4, 5], [6, 7]], expected: 2, desc: 'Nested meetings' },
    { intervals: [[1, 2], [2, 3], [3, 4]], expected: 1, desc: 'Back-to-back meetings' },
    { intervals: [[1, 3], [2, 4], [3, 5]], expected: 2, desc: 'Overlapping chain' },
    { intervals: [[5, 10]], expected: 1, desc: 'Single meeting' },
    { intervals: [], expected: 0, desc: 'No meetings' },
];

testCasesMeetingRooms.forEach((test, i) => {
    const result = minMeetingRooms(test.intervals);
    const status = result === test.expected ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | Expected: ${test.expected} | Got: ${result} | ${test.desc}`);
});