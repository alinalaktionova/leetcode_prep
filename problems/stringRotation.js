// #3 String Rotation (Left/Right Shift)
// Rotate string by leftshift and rightshift values
// Net rotation = (rightshift - leftshift) % len
// Easy warm-up - just modular arithmetic

// 💡 Key idea (IMPORTANT)
// Instead of doing many shifts. Combine them into ONE: netShift = (rightShift - leftShift)
// Normalize it.Because shift can be large: netShift = ((rightShift - leftShift) % n + n) % n

const rotateString = (s, leftShift, rightShift) => {
    const n = s.length;
    const k = ((rightShift - leftShift) % n + n) % n;

    return s.slice(n - k) + s.slice(0, n - k);
}

// Test cases
const rotationTestCases = [
    {
        name: 'Case 1: Basic right shift',
        s: 'abcde',
        leftShift: 0,
        rightShift: 2,
        expected: 'deabc'
    },
    {
        name: 'Case 2: Basic left shift',
        s: 'abcde',
        leftShift: 2,
        rightShift: 0,
        expected: 'cdeab'
    },
    {
        name: 'Case 3: Combined shifts (net right)',
        s: 'abcde',
        leftShift: 1,
        rightShift: 3,
        expected: 'deabc'  // net = 3-1 = 2 right
    },
    {
        name: 'Case 4: Combined shifts (net left)',
        s: 'abcde',
        leftShift: 4,
        rightShift: 1,
        expected: 'deabc'  // net = 1-4 = -3 = 3 left
    },
    {
        name: 'Case 5: Shift equals length (no change)',
        s: 'abcde',
        leftShift: 0,
        rightShift: 5,
        expected: 'abcde'
    },
    {
        name: 'Case 6: Shift larger than length',
        s: 'abcde',
        leftShift: 0,
        rightShift: 12,
        expected: 'deabc'  // 12 % 5 = 2 right
    },
    {
        name: 'Case 7: Equal shifts (no change)',
        s: 'hello',
        leftShift: 7,
        rightShift: 7,
        expected: 'hello'
    },
    {
        name: 'Case 8: Single character',
        s: 'x',
        leftShift: 100,
        rightShift: 50,
        expected: 'x'
    }
];

for (const tc of rotationTestCases) {
    const result = rotateString(tc.s, tc.leftShift, tc.rightShift);
    const passed = result === tc.expected;
    console.log(`${tc.name}: ${passed ? 'PASSED' : 'FAILED'}`);
    if (!passed) {
        console.log(`  Expected: "${tc.expected}"`);
        console.log(`  Got:      "${result}"`);
    }
}