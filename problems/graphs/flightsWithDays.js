// You are given:
// n cities labeled 0..n-1
// a list of flights that operate on specific days
// a starting city

// You can travel from fromCity to toCity only on that day.
// Each flight takes 1 day.

// Find the minimum number of days required to visit all cities at least once, starting from the given city.

const minDaysVisitAll = (n, flights, start) => {
    const graph = new Map();
    for(let i = 0; i < n; i++) {
        graph.set(i, []);
    }
    for(const [from, to, day] of flights) {
        graph.get(from).push([to, day]);
    }

    const queue = [[start, 0, new Set([start])]];  // city, currentDay, visitedCities

    while(queue.length) {
        const [currCity, currDay, visitedCities] = queue.shift();

        if(visitedCities.size === n) {
            return currDay;
        }

        for(const [city, day] of graph.get(currCity)) {
            if(day !== currDay) continue;
            const newVisited = new Set(visitedCities);
            newVisited.add(city);
            queue.push([city, currDay + 1, newVisited]);
        }
    }

    return -1;
}

// Test cases
// Flight format: [from, to, operatingDay] - flight only available on that specific day
// Start on day 0, each flight takes 1 day
const testCasesFlights = [
    {
        n: 3,
        flights: [[0, 1, 0], [1, 2, 1]],
        start: 0,
        expected: 2,
        desc: 'Day 0: fly 0→1, Day 1: fly 1→2, arrive day 2'
    },
    {
        n: 1,
        flights: [],
        start: 0,
        expected: 0,
        desc: 'Single city, already there'
    },
    {
        n: 2,
        flights: [[0, 1, 0]],
        start: 0,
        expected: 1,
        desc: 'Direct flight on day 0, arrive day 1'
    },
    {
        n: 3,
        flights: [[0, 1, 0], [0, 2, 0]],
        start: 0,
        expected: -1,
        desc: 'Can only take one flight on day 0, cannot visit all'
    },
    {
        n: 4,
        flights: [[0, 1, 0], [1, 2, 1], [2, 3, 2]],
        start: 0,
        expected: 3,
        desc: 'Chain: 0→1→2→3 on consecutive days'
    },
    {
        n: 3,
        flights: [[0, 1, 0], [1, 0, 1], [0, 2, 2]],
        start: 0,
        expected: 3,
        desc: 'Go to 1, return to 0, then go to 2'
    },
    {
        n: 2,
        flights: [[0, 1, 5]],
        start: 0,
        expected: -1,
        desc: 'Flight on day 5 but no way to wait (need wait logic)'
    },
    {
        n: 3,
        flights: [[0, 1, 0], [1, 2, 2]],
        start: 0,
        expected: -1,
        desc: 'Gap in days - at city 1 on day 1, flight on day 2 (need wait)'
    },
];

testCasesFlights.forEach((test, i) => {
    const result = minDaysVisitAll(test.n, test.flights, test.start);
    const status = result === test.expected ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | Expected: ${test.expected} | Got: ${result} | ${test.desc}`);
});