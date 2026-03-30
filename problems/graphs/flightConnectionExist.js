// canReach(routes: List[FlightRoute], cityA: str, cityB: str) -> bool

// Booking.com — Flight Connections Coding Challenge
// Context: Booking.com recently launched a Flights product alongside its core accommodation business. The Flights team needs to build a route-planning engine that helps travelers find connections between cities. You are given a dataset of flight routes operated by various airlines.
// Data Format
// You are provided with a flights table where each record represents a direct flight route:
// Example dataset:
// routes = [
//     ["Amsterdam", "London"),
//     FlightRoute("R2", "London", "Paris"),
//     FlightRoute("R3", "Paris", "Barcelona"),
//     FlightRoute("R4", "Amsterdam", "Berlin"),
//     FlightRoute("R5", "Berlin", "Rome"),
//     FlightRoute("R6", "Rome", "Barcelona"),
//     FlightRoute("R7", "London", "Dublin"),
//     FlightRoute("R8", "Tokyo", "Seoul"),
// ]
// This represents the following route network:
// Amsterdam ──→ London ──→ Paris ──→ Barcelona
//     │                      ↑
//     └──→ Berlin ──→ Rome ──┘

// London ──→ Dublin
// Tokyo ──→ Seoul

// Task 1 — Can We Get There?
// Problem
// A customer on Booking.com searches for a trip from City A to City B. 
// Before showing any results, we need to verify whether it is even possible 
// to reach City B from City A using one or more connecting flights from our route network.

const canReach = (routes, cityA, cityB) => {
    const destinationMap = new Map();
    const allCities = new Set();
    
    for (const [from, to] of routes) {
        destinationMap.set(from, [...(destinationMap.get(from) || []), to]);
        allCities.add(from);
        allCities.add(to);
    }
    

    if(!allCities.has(cityA) || !allCities.has(cityB)) return false;

    const visitedCities = new Set();
    const traverseStack = [cityA];

    while(traverseStack.length) {
        const currentCity = traverseStack.pop();
        if(visitedCities.has(currentCity)) {
            continue;
        }
        if(currentCity == cityB) {
            return true;
        }
        visitedCities.add(currentCity);
        const destinations = destinationMap.get(currentCity) || [];
        traverseStack.push(...destinations);
    }

    return false;
}

// Test cases
const routes = [
    ['Amsterdam', 'London'],
    ['London', 'Paris'],
    ['Paris', 'Barcelona'],
    ['Amsterdam', 'Berlin'],
    ['Berlin', 'Rome'],
    ['Rome', 'Barcelona'],
    ['London', 'Dublin'],
    ['Tokyo', 'Seoul'],
];

const tests = [
    { cityA: 'Amsterdam', cityB: 'Barcelona', expected: true, desc: 'Multi-hop connection exists' },
    { cityA: 'Amsterdam', cityB: 'Dublin', expected: true, desc: 'Via London to Dublin' },
    { cityA: 'Tokyo', cityB: 'Seoul', expected: true, desc: 'Direct connection' },
    { cityA: 'Amsterdam', cityB: 'Seoul', expected: false, desc: 'No connection between networks' },
    { cityA: 'Barcelona', cityB: 'Amsterdam', expected: false, desc: 'Reverse direction (no route)' },
    { cityA: 'NYC', cityB: 'London', expected: false, desc: 'Origin city not in routes' },
    { cityA: 'London', cityB: 'NYC', expected: false, desc: 'Destination city not in routes' },
    { cityA: 'Amsterdam', cityB: 'Amsterdam', expected: false, desc: 'Same city (no self-loop)' },
];

tests.forEach((test, i) => {
    const result = canReach(routes, test.cityA, test.cityB);
    const status = result === test.expected ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | ${test.cityA} → ${test.cityB} | Expected: ${test.expected} | Got: ${result}`);
});
