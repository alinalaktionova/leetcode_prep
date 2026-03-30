// const connections = 
// {
//     new("Amsterdam", "London",    80),
//     new("Amsterdam", "Berlin",    75),
//     new("Amsterdam", "Paris",     350),
//     new("London",    "Paris",     120),
//     new("London",    "Barcelona", 250),
//     new("Berlin",    "Rome",      110),
//     new("Berlin",    "Barcelona", 190),
//     new("Paris",     "Barcelona", 95),
//     new("Rome",      "Barcelona", 85),
// };


//bool CanReachWithinBudget(
//     List<Connection> connections,
//     string startCity,
//     string endCity,
//     int budget
// )


// You are given a list of flight connections with prices, 
// a start city, an end city, and a maximum budget and max k stops.
// Determine whether there exists any route (direct or with layovers) 
// from the start city to the end city where the total cost of all flights does not exceed the budget.



// Dijkstra
// Always expand the currently cheapest known city next (using a min-priority queue).
// When you “finalize” a city, its cost is guaranteed minimal (for non-negative weights).

const canReachWithinBudget = (connections, startCity, endCity, budget, k) => { 
    const graph = new Map();
    const allCities = new Set();

    for(const [start, end, cost] of connections) {
        graph.set(start, graph.get(start) || []);
        graph.get(start).push([end, cost]);
        allCities.add(start);
        allCities.add(end);
    }

    if(!allCities.has(startCity) || !allCities.has(endCity)) return false;

    // ensure we don't process uneffective paths 
    const minCostMap = new Map();
    minCostMap.set(startCity, new Map());
    minCostMap.get(startCity).set(0, 0);  // city -> flightUsed -> cost

    const queue = [[startCity, 0, 0]];

    const maxFlights = k + 1;

    while(queue.length) {
        queue.sort((a, b) => a[1] - b[1]); // ensure we process cheapest first - Dijkstra
        const [currCity, currCost, currStops] = queue.shift();

        if(currCost > budget)return false;
        if(currCity === endCity) return true;
        if(currStops === maxFlights) continue;

        const bestAtState = minCostMap.get(currCity)?.get(currStops);
        if(bestAtState !== undefined && currCost !== bestAtState) continue;

        const connectionCities = graph.get(currCity) || [];
        for(const [city, cost] of connectionCities) {
            const nextCityCost = currCost + cost;
            const stops = currStops + 1;
            if(nextCityCost > budget) continue;
            if(stops > maxFlights) continue;

            if(!minCostMap.has(city)) minCostMap.set(city, new Map());
            const bestCost = minCostMap.get(city)?.get(stops);

            if(bestCost === undefined || nextCityCost < bestCost) {
                minCostMap.get(city).set(stops, nextCityCost);
                queue.push([city, nextCityCost, stops])
            }
        }
    }
    
    return false;
}

// Test cases
const connections = [
    ['Amsterdam', 'London', 80],
    ['Amsterdam', 'Berlin', 75],
    ['Amsterdam', 'Paris', 350],
    ['London', 'Paris', 120],
    ['London', 'Barcelona', 250],
    ['Berlin', 'Rome', 110],
    ['Berlin', 'Barcelona', 190],
    ['Paris', 'Barcelona', 95],
    ['Rome', 'Barcelona', 85],
];

const testCasesBudget = [
    { start: 'Amsterdam', end: 'Barcelona', budget: 300, k: 2, expected: true, desc: 'Via Berlin->Rome->Barcelona (75+110+85=270)' },
    { start: 'Amsterdam', end: 'Barcelona', budget: 264, k: 2, expected: false, desc: 'Cheapest is 265 (Berlin->Barcelona), budget too low' },
    { start: 'Amsterdam', end: 'Barcelona', budget: 300, k: 1, expected: true, desc: 'Via Berlin->Barcelona (75+190=265)' },
    { start: 'Amsterdam', end: 'Barcelona', budget: 250, k: 1, expected: false, desc: 'Need 265 min with 1 stop' },
    { start: 'Amsterdam', end: 'Paris', budget: 200, k: 1, expected: true, desc: 'Via London (80+120=200)' },
    { start: 'Amsterdam', end: 'Paris', budget: 350, k: 0, expected: true, desc: 'Direct flight (350)' },
    { start: 'Amsterdam', end: 'Paris', budget: 199, k: 1, expected: false, desc: 'Via London costs 200, budget 199' },
    { start: 'Amsterdam', end: 'Amsterdam', budget: 100, k: 2, expected: true, desc: 'Same city, already there' },
    { start: 'Amsterdam', end: 'Tokyo', budget: 1000, k: 5, expected: false, desc: 'Tokyo not in graph' },
    { start: 'Barcelona', end: 'Amsterdam', budget: 1000, k: 5, expected: false, desc: 'No reverse routes' },
    { start: 'Rome', end: 'Barcelona', budget: 85, k: 0, expected: true, desc: 'Direct Rome->Barcelona (85)' },
];

testCasesBudget.forEach((test, i) => {
    const result = canReachWithinBudget(connections, test.start, test.end, test.budget, test.k);
    const status = result === test.expected ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | ${test.start} → ${test.end} (budget: ${test.budget}, k: ${test.k}) | Expected: ${test.expected} | Got: ${result} | ${test.desc}`);
});