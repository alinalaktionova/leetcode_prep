// Cities with 3+ Hotels of Same Name
// Given a stream of rows (hotelId, hotelName, cityName), 
// find cities that have 3 or more hotels with the same name.


const findCitiesWithMoreThan3SameHotelNames = (hotelsList) => {
    const map = new Map(); // {city: hotelMap}
    const resultCities = new Set(); 

    for(const [_, hotelName, city] of hotelsList) {
        if(!map.has(city)) {
            map.set(city, new Map());
        }
        
        const hotelInfo = map.get(city);
        const newHotelCount = (hotelInfo.get(hotelName) || 0) + 1;
        hotelInfo.set(hotelName, newHotelCount);
        if (newHotelCount === 3) {
            resultCities.add(city);
        }
    }

    return [...resultCities];
}

// Test cases
const citiesTestCases = [
    {
        name: 'Case 1: Basic - city with 3 same hotels',
        hotelsList: [
            [1, 'Hilton', 'NYC'],
            [2, 'Hilton', 'NYC'],
            [3, 'Hilton', 'NYC']
        ],
        expected: ['NYC']
    },
    {
        name: 'Case 2: Not enough same hotels (only 2)',
        hotelsList: [
            [1, 'Hilton', 'NYC'],
            [2, 'Hilton', 'NYC'],
            [3, 'Marriott', 'NYC']
        ],
        expected: []
    },
    {
        name: 'Case 3: Multiple cities qualify',
        hotelsList: [
            [1, 'Hilton', 'NYC'],
            [2, 'Hilton', 'NYC'],
            [3, 'Hilton', 'NYC'],
            [4, 'Marriott', 'LA'],
            [5, 'Marriott', 'LA'],
            [6, 'Marriott', 'LA']
        ],
        expected: ['NYC', 'LA']
    },
    {
        name: 'Case 4: Same hotel name in different cities',
        hotelsList: [
            [1, 'Hilton', 'NYC'],
            [2, 'Hilton', 'LA'],
            [3, 'Hilton', 'NYC'],
            [4, 'Hilton', 'LA'],
            [5, 'Hilton', 'NYC']
        ],
        expected: ['NYC']  // NYC has 3 Hiltons, LA only has 2
    },
    {
        name: 'Case 5: More than 3 same hotels',
        hotelsList: [
            [1, 'Hilton', 'NYC'],
            [2, 'Hilton', 'NYC'],
            [3, 'Hilton', 'NYC'],
            [4, 'Hilton', 'NYC'],
            [5, 'Hilton', 'NYC']
        ],
        expected: ['NYC']  // should only appear once
    },
    {
        name: 'Case 6: Empty list',
        hotelsList: [],
        expected: []
    },
    {
        name: 'Case 7: Different hotels in same city',
        hotelsList: [
            [1, 'Hilton', 'NYC'],
            [2, 'Marriott', 'NYC'],
            [3, 'Hyatt', 'NYC']
        ],
        expected: []
    }
];

for (const tc of citiesTestCases) {
    const result = findCitiesWithMoreThan3SameHotelNames(tc.hotelsList);
    const passed = JSON.stringify(result) === JSON.stringify(tc.expected);
    console.log(`${tc.name}: ${passed ? 'PASSED' : 'FAILED'}`);
    if (!passed) {
        console.log(`  Expected: ${JSON.stringify(tc.expected)}`);
        console.log(`  Got:      ${JSON.stringify(result)}`);
    }
}