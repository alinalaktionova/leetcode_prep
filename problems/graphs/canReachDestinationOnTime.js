const canReachOnTime = (routes, startCity, endCity, earliestDeparture, latestArrival) => {
    const destDepArrTime = new Map();
    const allCities = new Set();
    
    for(const [from, to, depTime, arrTime] of routes) {
        destDepArrTime.set(from, [...destDepArrTime.get(from) || [], [to, depTime, arrTime]]);
        allCities.add(from);
        allCities.add(to);
    }

    if(!allCities.has(startCity) || !allCities.has(endCity)) {
        return false;
    }

    const queue = [[startCity, earliestDeparture]]; 

    while(queue.length) {
        const [currCity, time] = queue.shift();

        if(currCity === endCity && time <= latestArrival) {
            return true;
        }

        const destinations = destDepArrTime.get(currCity) || [];
        for(const [city, depTime, arrTime] of destinations) {
            if(depTime >= time) {
                queue.push([city, arrTime]);
            }
        }
    }

    return false;
}

// Test cases
// Route format: [from, to, departureTime, arrivalTime]
const testRoutes = [
    ['Amsterdam', 'London', 800, 900],
    ['Amsterdam', 'London', 1400, 1500],
    ['London', 'Paris', 1000, 1130],
    ['London', 'Paris', 1600, 1730],
    ['Paris', 'Barcelona', 1200, 1400],
    ['Paris', 'Barcelona', 1800, 2000],
    ['Amsterdam', 'Berlin', 900, 1100],
    ['Berlin', 'Barcelona', 1200, 1500],
    ['Tokyo', 'Seoul', 800, 1000],
];

const tests2 = [
    { start: 'Amsterdam', end: 'Barcelona', earliest: 800, latest: 1500, expected: true, desc: 'Via Berlin (900->1100, 1200->1500)' },
    { start: 'Amsterdam', end: 'Barcelona', earliest: 800, latest: 1400, expected: true, desc: 'Via London->Paris (800->900, 1000->1130, 1200->1400)' },
    { start: 'Amsterdam', end: 'Barcelona', earliest: 1400, latest: 2000, expected: true, desc: 'Afternoon route via London->Paris' },
    { start: 'Amsterdam', end: 'Barcelona', earliest: 800, latest: 1200, expected: false, desc: 'Not enough time' },
    { start: 'Amsterdam', end: 'Paris', earliest: 800, latest: 1130, expected: true, desc: 'Two hops, tight timing' },
    { start: 'Amsterdam', end: 'Seoul', expected: false, desc: 'No connection between networks' },
    { start: 'Tokyo', end: 'Seoul', earliest: 700, latest: 1100, expected: true, desc: 'Direct flight on time' },
    { start: 'Tokyo', end: 'Seoul', earliest: 900, latest: 1100, expected: false, desc: 'Departure too early' },
];

tests2.forEach((test, i) => {
    const result = canReachOnTime(testRoutes, test.start, test.end, test.earliest, test.latest);
    const status = result === test.expected ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | ${test.start} → ${test.end} [${test.earliest}-${test.latest}] | Expected: ${test.expected} | Got: ${result} | ${test.desc}`);
});
