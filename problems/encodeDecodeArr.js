// encode: right → left
// decode: left → right

// For each position i, the encoded value should be arr[i] - arr[i - 1], 
// but if I update from left to right I destroy the previous original value before using it. 
// So for in-place encoding I iterate from right to left. 
// For decoding, I do the reverse and rebuild prefix values from left to right. 
// Both operations are O(n) time and O(1) extra space.

const encodeInPlace= (arr) => {
    if (arr.length === 0) return arr;

    for (let i = arr.length - 1; i > 0; i--) {
        arr[i] = arr[i] - arr[i - 1];
    }

    return arr;
}

const decodeInPlace = (arr) => {
    if (arr.length === 0) return arr;

    for (let i = 1; i < arr.length; i++) {
        arr[i] = arr[i] + arr[i - 1];
    }

    return arr;
}

// FOLLOW UP with partitions 
function encodePartitionLocally(partition) {
    if (partition.length === 0) {
        return {
            encoded: [],
            firstOriginal: null,
            lastOriginal: null,
        };
    }

    const encoded = [...partition];
    const firstOriginal = partition[0];
    const lastOriginal = partition[partition.length - 1];

    for (let i = encoded.length - 1; i > 0; i--) {
        encoded[i] = encoded[i] - encoded[i - 1];
    }

    return {
        encoded,
        firstOriginal,
        lastOriginal,
    };
}

function encodeWithPartitions(partitions) {
    const processed = partitions.map(encodePartitionLocally);

    for (let i = 1; i < processed.length; i++) {
        if (processed[i].encoded.length === 0) continue;

        processed[i].encoded[0] =
            processed[i].firstOriginal - processed[i - 1].lastOriginal;
    }

    return processed.map(p => p.encoded);
}


console.log("=== Encode tests ===");
console.log(encodeInPlace([100, 105, 110, 108, 120])); // [100, 5, 5, -2, 12]
console.log(encodeInPlace([1])); // [1]
console.log(encodeInPlace([])); // []
console.log(encodeInPlace([5, 5, 5])); // [5, 0, 0]
console.log(encodeInPlace([5, 3, 0, -2])); // [5, -2, -3, -2]
console.log(encodeInPlace([-5, -2, -10])); // [-5, 3, -8]
console.log(encodeInPlace([10, 7, 7, 20])); // [10, -3, 0, 13]

console.log("=== Decode tests ===");
console.log(decodeInPlace([100, 5, 5, -2, 12])); // [100, 105, 110, 108, 120]
console.log(decodeInPlace([1])); // [1]
console.log(decodeInPlace([])); // []
console.log(decodeInPlace([5, 0, 0])); // [5, 5, 5]
console.log(decodeInPlace([5, -2, -3, -2])); // [5, 3, 0, -2]
console.log(decodeInPlace([-5, 3, -8])); // [-5, -2, -10]
console.log(decodeInPlace([10, -3, 0, 13])); // [10, 7, 7, 20]

const partitions = [
    [100, 105, 110],
    [108, 120, 130],
    [128, 140]
];

const encodedPartitions = encodeWithPartitions(partitions);

console.log(encodedPartitions.flat());
// [
//   [100, 5, 5],
//   [-2, 12, 10],
//   [-2, 12]
// ]