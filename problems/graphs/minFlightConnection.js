const minFlights = (routes, cityA, cityB) => {
    const destinationMap = new Map();
    const allCities = new Set();

    for(const [from, to] of routes) {
        destinationMap.set(from, [...destinationMap.get(from) || [], to]);
        allCities.add(from);
        allCities.add(to);
    }

    if(!allCities.has(cityA) || !allCities.has(cityB)) {
        return -1;
    }

    const visitedCities = new Set();
    const queue = [[cityA, 0]];
    while(queue.length) {
        const [ city, countSteps ] = queue.shift();
        if(visitedCities.has(city)) {
            continue;
        }

        visitedCities.add(city);
        if(city === cityB) return countSteps;

        const destinations = destinationMap.get(city) || [];
        for(const destination of destinations) {
            queue.push([destination, countSteps + 1]);
        }
    }

    return -1;
}


// Test cases
const routesTest = [
    ['Amsterdam', 'London'],
    ['London', 'Paris'],
    ['Paris', 'Barcelona'],
    ['Amsterdam', 'Berlin'],
    ['Berlin', 'Rome'],
    ['Rome', 'Barcelona'],
    ['London', 'Dublin'],
    ['Tokyo', 'Seoul'],
];

const tests1 = [
    { cityA: 'Amsterdam', cityB: 'London', expected: 1, desc: 'Direct flight' },
    { cityA: 'Amsterdam', cityB: 'Paris', expected: 2, desc: 'One connection' },
    { cityA: 'Amsterdam', cityB: 'Barcelona', expected: 3, desc: 'Via London->Paris->Barcelona' },
    { cityA: 'Amsterdam', cityB: 'Dublin', expected: 2, desc: 'Via London' },
    { cityA: 'Tokyo', cityB: 'Seoul', expected: 1, desc: 'Direct flight (isolated network)' },
    { cityA: 'Amsterdam', cityB: 'Seoul', expected: -1, desc: 'No connection between networks' },
    { cityA: 'Barcelona', cityB: 'Amsterdam', expected: -1, desc: 'Reverse direction (no route)' },
    { cityA: 'NYC', cityB: 'London', expected: -1, desc: 'Origin city not in routes' },
    { cityA: 'Amsterdam', cityB: 'Amsterdam', expected: 0, desc: 'Same city' },
];

tests1.forEach((test, i) => {
    const result = minFlights(routesTest, test.cityA, test.cityB);
    const status = result === test.expected ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | ${test.cityA} → ${test.cityB} | Expected: ${test.expected} | Got: ${result} | ${test.desc}`);
});
