// 🧩 Problem: Maximum Concurrent Sessions
// You are given a list of sessions.
// Each session represents a time interval during which a user is active in the system.
// Each session is represented as: [startTime, endTime]
// where:
// startTime = time when the session begins
// endTime = time when the session ends
// Your task is to determine the maximum number of sessions that were active at the same time.

const maxConcurrentSessions = (sessions) => {
    const events = [];

    for(const [startTime, endTime] of sessions) {
        events.push([startTime, +1]);
        events.push([endTime, -1]);
    }

    events.sort((a, b) => {
        if(a[0] !== b[0]) {
            return a[0] - b[0];
        }
        return a[1] - b[1];
    });

    let currSessions = 0;
    let maxConcurrentSessions = 0;

    for(const [_, currChange] of events) {
        currSessions += currChange;
        if(currSessions > maxConcurrentSessions) {
            maxConcurrentSessions = currSessions;
        }
    }

    return maxConcurrentSessions;
}

// Test cases
// Session format: [startTime, endTime]
// Note: If session ends at T and another starts at T, they are NOT concurrent (end processed first)
const testCasesSessions = [
    {
        sessions: [[1, 5]],
        expected: 1,
        desc: 'Single session'
    },
    {
        sessions: [[1, 5], [2, 6], [3, 7]],
        expected: 3,
        desc: 'Three overlapping sessions'
    },
    {
        sessions: [[1, 3], [4, 6], [7, 9]],
        expected: 1,
        desc: 'No overlap, sequential sessions'
    },
    {
        sessions: [[1, 5], [5, 10]],
        expected: 1,
        desc: 'Back-to-back (end=start), not concurrent'
    },
    {
        sessions: [[1, 10], [2, 3], [4, 5], [6, 7]],
        expected: 2,
        desc: 'One long session with nested short ones'
    },
    {
        sessions: [[1, 10], [1, 10], [1, 10]],
        expected: 3,
        desc: 'Three identical sessions'
    },
    {
        sessions: [[1, 4], [2, 5], [3, 6], [4, 7]],
        expected: 3,
        desc: 'Overlapping chain, max 3 at time 3'
    },
    {
        sessions: [],
        expected: 0,
        desc: 'No sessions'
    },
    {
        sessions: [[5, 10], [1, 3], [2, 6], [8, 12]],
        expected: 2,
        desc: 'Unordered input, max 2 concurrent'
    },
    {
        sessions: [[1, 2], [1, 2], [1, 2], [1, 2], [1, 2]],
        expected: 5,
        desc: 'Five identical short sessions'
    },
];

testCasesSessions.forEach((test, i) => {
    const result = maxConcurrentSessions(test.sessions);
    const status = result === test.expected ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | Expected: ${test.expected} | Got: ${result} | ${test.desc}`);
});