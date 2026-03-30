// 🧩 Problem: Visit All Cities Path
// You are given:
// - n cities labeled 0..n-1
// - a list of undirected connections edges, where each edge (a, b) means you can travel between cities a and b
// - a start city

// Your task is to return a valid travel path (a list of city IDs) that:
// - Starts at start
// - Visits every city at least once
// - Each step moves along an existing edge (adjacent cities)
// - If it is impossible to visit all cities (graph is disconnected from start), return []
// ✅ You are allowed to visit cities multiple times (backtracking is allowed).


const visitAllCities = (n, edges, start) => {
    const graph = new Map();

    for(let i = 0; i < n; i++) {
        graph.set(i, []);
    }

    for(const [from, to] of edges) {
        graph.get(from).push(to);
        graph.get(to).push(from);
    }


    const route = [];
    const visited = new Set();

    const dfs = (city) => {
        visited.add(city);
        route.push(city);

        const destinations = graph.get(city);
        for(const dest of destinations) {
            if(visited.has(dest)) continue;
            dfs(dest);
            route.push(city);
        }
    }

    dfs(start);

    if (visited.size !== n) return []; // disconnected

    return route;
}

// Helper to validate path
const isValidPath = (n, edges, start, path) => {
    // Build adjacency for validation
    const adj = new Map();
    for (let i = 0; i < n; i++) adj.set(i, new Set());
    for (const [a, b] of edges) {
        adj.get(a).add(b);
        adj.get(b).add(a);
    }

    // Check if graph is disconnected from start
    const reachable = new Set();
    const dfs = (c) => { reachable.add(c); adj.get(c).forEach(x => !reachable.has(x) && dfs(x)); };
    dfs(start);
    const isDisconnected = reachable.size !== n;

    // Empty path is valid only if graph is disconnected
    if (path.length === 0) return isDisconnected;

    if (path[0] !== start) return false;

    // Check all steps are valid edges
    for (let i = 1; i < path.length; i++) {
        if (!adj.get(path[i-1])?.has(path[i])) return false;
    }

    // Check all cities visited
    const visited = new Set(path);
    for (let i = 0; i < n; i++) {
        if (!visited.has(i)) return false;
    }

    return true;
};

// Test cases
const testCasesVisit = [
    {
        n: 4,
        edges: [[0, 1], [1, 2], [2, 3]],
        start: 0,
        desc: 'Linear path 0-1-2-3'
    },
    {
        n: 4,
        edges: [[0, 1], [0, 2], [0, 3]],
        start: 0,
        desc: 'Star graph from center'
    },
    {
        n: 4,
        edges: [[0, 1], [0, 2], [0, 3]],
        start: 1,
        desc: 'Star graph from leaf (needs backtracking)'
    },
    {
        n: 5,
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
        start: 0,
        desc: 'Cycle of 5 cities'
    },
    {
        n: 6,
        edges: [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5]],
        start: 0,
        desc: 'Tree structure with branches'
    },
    {
        n: 3,
        edges: [[0, 1]],
        start: 0,
        desc: 'Disconnected graph - city 2 unreachable, should return []'
    },
    {
        n: 1,
        edges: [],
        start: 0,
        desc: 'Single city, no edges'
    },
    {
        n: 4,
        edges: [[0, 1], [1, 2], [2, 0], [2, 3]],
        start: 0,
        desc: 'Triangle with tail'
    },
];

testCasesVisit.forEach((test, i) => {
    const result = visitAllCities(test.n, test.edges, test.start);
    const valid = isValidPath(test.n, test.edges, test.start, result);
    const status = valid ? '✓' : '✗';
    console.log(`Test ${i + 1}: ${status} | Path: [${result.join(',')}] | ${test.desc}`);
});