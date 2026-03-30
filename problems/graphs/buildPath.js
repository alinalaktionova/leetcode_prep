// City Path from Pairs
// pairs=[["Milan","Mexico"],["Mexico","Dubai"],["Berlin","Milan"],["Barcelona","Berlin"]]
// start="Barcelona"

// Expected:
// ["Barcelona","Berlin","Milan","Mexico","Dubai"]

// 1️⃣ Each city appears at most once as a starting city
// 2️⃣ The routes form one valid chain (no branches)
// 3️⃣ The path must follow the direction of travel

const buildPath = (pairs, startCity) => {
    const graph = new Map();

    for(const [from, to] of pairs) {
        graph.set(from, to);
    }

    const route = [];
    let currCity = startCity;

    while(currCity) {
        route.push(currCity);
        const nextCity  = graph.get(currCity);
        currCity = nextCity;
    }

    return route;
}

// Test cases
const testCasesPath = [
    {
        pairs: [['Milan', 'Mexico'], ['Mexico', 'Dubai'], ['Berlin', 'Milan'], ['Barcelona', 'Berlin']],
        start: 'Barcelona',
        expected: ['Barcelona', 'Berlin', 'Milan', 'Mexico', 'Dubai'],
        desc: 'Full chain from Barcelona to Dubai'
    },
    {
        pairs: [['A', 'B'], ['B', 'C'], ['C', 'D']],
        start: 'A',
        expected: ['A', 'B', 'C', 'D'],
        desc: 'Simple linear path'
    },
    {
        pairs: [['A', 'B'], ['B', 'C'], ['C', 'D']],
        start: 'B',
        expected: ['B', 'C', 'D'],
        desc: 'Start from middle of chain'
    },
    {
        pairs: [['X', 'Y']],
        start: 'X',
        expected: ['X', 'Y'],
        desc: 'Single pair'
    },
    {
        pairs: [['London', 'Paris'], ['Paris', 'Rome'], ['Rome', 'Athens'], ['Athens', 'Cairo']],
        start: 'London',
        expected: ['London', 'Paris', 'Rome', 'Athens', 'Cairo'],
        desc: 'European route to Cairo'
    },
    {
        pairs: [],
        start: 'A',
        expected: ['A'],
        desc: 'No pairs, just start city'
    },
];

testCasesPath.forEach((test, i) => {
    const result = buildPath(test.pairs, test.start);
    const expected = JSON.stringify(test.expected);
    const got = JSON.stringify(result);
    const status = expected === got ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | Expected: ${expected} | Got: ${got} | ${test.desc}`);
});