// Sort Hotels by Average Review Score Each line of input contains
// a hotel ID and a review score (e.g., "1000 4", "1000 7", "2000 10").
// Compute each hotel's average score and output hotel IDs sorted by average 
// score descending, ties broken by smallest ID first.

const sortHotelsByAverage = (lines) => {
    const hotelsMap = new Map(); // hotelId -> { totalRating, count }

    // 1. Aggregate sum + count
    for (const line of lines) {
        const [hotelId, rating] = line.split(' ').map(Number);
        
        if(!hotelsMap.has(hotelId)) {
            hotelsMap.set(hotelId, { totalRating: 0, count: 0 });
        } else {
            const entry = hotelsMap.get(hotelId);
            entry.totalRating += rating;
            entry.count += 1;
        }
    }

    const averageRatings = []; // [hotelId, averageRating];

    // 2. Calculate average
    for (const [hotelId, {totalRating, count}] of hotelsMap.entries()) {
        averageRatings.push([hotelId, totalRating / count]);
    }

    // 3. Sort by average desc, then hotelId asc
    averageRatings.sort((a, b) => {
        if(a[1] !== b[1]) {
            return b[1] - a[1];
        }
        return a[0] - b[0];
    });

    return averageRatings.map((entry) => entry[0]);
}

// Test cases
const sortHotelsTestCases = [
    {
        name: 'Case 1: Basic - single review per hotel',
        lines: ['1000 8', '2000 9', '3000 7'],
        expected: [2000, 1000, 3000]  // 9 > 8 > 7
    },
    {
        name: 'Case 2: Multiple reviews per hotel',
        lines: ['1000 4', '1000 8', '2000 10', '2000 6'],
        expected: [2000, 1000]  // avg 8 vs avg 6
    },
    {
        name: 'Case 3: Tie-breaker (same average, lower ID wins)',
        lines: ['3000 10', '1000 10', '2000 10'],
        expected: [1000, 2000, 3000]  // all avg 10, sort by ID
    },
    {
        name: 'Case 4: Mixed reviews',
        lines: ['100 5', '200 10', '100 10', '200 2', '300 8'],
        expected: [300, 100, 200]  // avg: 100=7.5, 200=6, 300=8
    },
    {
        name: 'Case 5: Single hotel multiple reviews',
        lines: ['1000 2', '1000 4', '1000 6', '1000 8'],
        expected: [1000]  // avg = 5
    },
    {
        name: 'Case 6: Decimal averages',
        lines: ['1000 7', '1000 8', '2000 10', '2000 4'],
        expected: [1000, 2000]  // avg: 1000=7.5, 2000=7
    }
];

for (const tc of sortHotelsTestCases) {
    const result = sortHotelsByAverage(tc.lines);
    const passed = JSON.stringify(result) === JSON.stringify(tc.expected);
    console.log(`${tc.name}: ${passed ? 'PASSED' : 'FAILED'}`);
    if (!passed) {
        console.log(`  Expected: [${tc.expected}]`);
        console.log(`  Got:      [${result}]`);
    }
}