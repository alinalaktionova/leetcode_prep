// #1 Top K Hotels by Reviews ⭐️ (SIGNATURE - Asked Almost Every Time)
// Input: positive words, negative words, hotel IDs, reviews
// Scoring: positive = +3, negative = -1 per occurrence
// Output: Top K hotel IDs sorted by score, then by ID for ties

// Edge cases:
// - Case-insensitive matching
// - Ignore dots/commas
// - Word can appear multiple times → count each
// - k > unique hotels → return all

const topKHotels = (positiveKeywords, negativeKeywords, hotelIds, reviews, k) => {
    const positiveWordsSet = new Set(positiveKeywords.toLowerCase().split(/\s+/).filter(Boolean));
    const negativeKeywordsSet = new Set(negativeKeywords.toLowerCase().split(/\s+/).filter(Boolean));

    const scoredHotels = new Map(); // hotelId: score
    for(let i = 0; i < reviews.length; i++) {
        const hotelId = hotelIds[i];
        const text = reviews[i].toLowerCase();
        const words = text.match(/[a-z]+/g) || [];
        //i sm, slins!
        
        let score = 0;
        for(const word of words) {
            if(positiveWordsSet.has(word)) {
                score += 3;
            } else if (negativeKeywordsSet.has(word)) {
                score -= 1;
            }
        }
        scoredHotels.set(hotelId, (scoredHotels.get(hotelId) || 0) + score);
    }

    const result = [...scoredHotels.entries()].
    sort((a, b) => {
        if(a[1] !== b[1]) {
            return b[1] - a[1];
        } 
        return a[0] - b[0];
    })
    .map(entry => entry[0]);

    return result.slice(0, k);
}

// Test cases
const testCases = [
    {
        name: 'Case 1: Basic',
        positiveKeywords: 'clean comfortable great excellent',
        negativeKeywords: 'dirty noisy bad terrible',
        hotelIds: [1, 2, 3, 1, 2, 3],
        reviews: [
            'The room was clean and comfortable!',
            'Terrible experience, very noisy and dirty.',
            'Great location, excellent service.',
            'Bad food but clean rooms.',
            'Excellent stay, very comfortable bed.',
            'Noisy neighbors but great staff.'
        ],
        k: 3,
        expected: [1, 2, 3]
    },
    {
        name: 'Case 2: Tie-breaker (same score, lower ID wins)',
        positiveKeywords: 'good',
        negativeKeywords: 'bad',
        hotelIds: [5, 3, 7],
        reviews: ['good place', 'good stay', 'good hotel'],
        k: 2,
        expected: [3, 5]
    },
    {
        name: 'Case 3: Negative scores',
        positiveKeywords: 'amazing',
        negativeKeywords: 'awful dirty slow',
        hotelIds: [1, 2],
        reviews: ['awful dirty slow service', 'amazing experience'],
        k: 2,
        expected: [2, 1]
    },
    {
        name: 'Case 4: No keywords match',
        positiveKeywords: 'fantastic',
        negativeKeywords: 'horrible',
        hotelIds: [10, 20],
        reviews: ['nice place', 'okay stay'],
        k: 1,
        expected: [10]
    },
    {
        name: 'Case 5: Multiple same words in one review',
        positiveKeywords: 'clean',
        negativeKeywords: 'dirty',
        hotelIds: [1, 2],
        reviews: ['clean clean clean room', 'dirty room'],
        k: 2,
        expected: [1, 2]
    }
];

for (const tc of testCases) {
    const result = topKHotels(tc.positiveKeywords, tc.negativeKeywords, tc.hotelIds, tc.reviews, tc.k);
    const passed = JSON.stringify(result) === JSON.stringify(tc.expected);
    console.log(`${tc.name}: ${passed ? 'PASSED' : 'FAILED'}`);
    if (!passed) {
        console.log(`  Expected: [${tc.expected}]`);
        console.log(`  Got:      [${result}]`);
    }
}