// reservations = [
//  [1, 0, 6],
//  [2, 3, 8],
//  [3, 2, 4],
//  [4, 1, 8]
// ]

const lowOccupacyDates = (reservations) => {
    const THRESHOLD = 0.8;
    const DAYS_WEEK = 7;

    let maxDays = 0;
    
    for(const [id, start, end] of reservations) {
        if(end > maxDays) maxDays = end;
    }

    const lastDay = maxDays - 1; // reservation finished on last day, not inluding
    const result = [];
    if(maxDays < DAYS_WEEK) {
        return result;
    }

    const events = new Array(maxDays + 1).fill(0); // events for each day, we need maxDays to include diffArray[end] -= 1

    for(const [_, start, end] of reservations) {
        events[start] += 1;
        events[end] -= 1;
    }

    const prefixSum = new Array(lastDay + 1).fill(0); // active reservations per day
    prefixSum[0] = events[0];
    for(let i = 1; i <= lastDay; i++) {
        prefixSum[i] = prefixSum[i - 1] + events[i];
    } 

    let windowSum = 0;

    for(let i = 0; i < DAYS_WEEK; i++) {
        windowSum += prefixSum[i];
    }

    for(let day = DAYS_WEEK; day <= lastDay; day++) {
        const activeDayReservations = prefixSum[day];
        const average = windowSum/DAYS_WEEK;
        const threshold = average * THRESHOLD;

        if(activeDayReservations < threshold) {
            result.push(day);
        }
        
        windowSum -= prefixSum[day - DAYS_WEEK];
        windowSum += prefixSum[day];
    }

    return result;
}

// Test cases for lowOccupacyDates
// Algorithm: Day is "low" if occupancy < 80% of previous 7-day average
// Note: Days 0-6 are never checked; returns [] if maxDays < 7
const testCasesOccupancy = [
    {
        reservations: [[1, 0, 7], [2, 0, 7], [3, 0, 7], [4, 7, 10]],
        expected: [7, 8, 9],
        desc: 'Drop from 3 guests to 1 on day 7'
    },
    {
        reservations: [[1, 0, 15], [2, 0, 15], [3, 0, 15]],
        expected: [],
        desc: 'Consistent 3 guests, no low days'
    },
    {
        reservations: [[1, 0, 3]],
        expected: [],
        desc: 'Less than 7 days, returns empty'
    },
    {
        reservations: [],
        expected: [],
        desc: 'No reservations'
    },
    {
        reservations: [[1, 0, 10], [2, 0, 10], [3, 0, 8]],
        expected: [],
        desc: 'Slight drop day 8-9 (2 guests), still above 80% of ~2.7 avg'
    },
    {
        reservations: [[1, 0, 7], [2, 0, 7], [3, 0, 7], [4, 0, 7], [5, 0, 7], [6, 7, 14]],
        expected: [7, 8, 9, 10, 11, 12, 13],
        desc: 'Drop from 5 guests to 1, all days 7-13 are low'
    },
    {
        reservations: [[1, 0, 14], [2, 0, 14], [3, 7, 14]],
        expected: [],
        desc: 'Increase on day 7 (2→3), not low'
    },
];

testCasesOccupancy.forEach((test, i) => {
    const result = lowOccupacyDates(test.reservations);
    const expected = JSON.stringify(test.expected);
    const got = JSON.stringify(result);
    const status = expected === got ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | Expected: ${expected} | Got: ${got} | ${test.desc}`);
});
