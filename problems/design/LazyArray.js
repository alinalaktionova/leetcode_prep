// Design a data structure LazyArray that supports lazy evaluation of transformations.
// You are given an initial array of integers.
// Implement a class with the following methods:
// Constructor: new LazyArray(arr) arr is an array of integers
// map(fn) Returns a new LazyArray
// fn is a function (number) => number
// This function should be applied lazily (do NOT execute immediately)
// You can chain multiple map() calls
// indexOf(target)
// Applies all pending transformations
// Returns the first index where the transformed value equals target
// If not found, return -1


class LazyArray {
    // create an array
    // create a queue with operation
    // in map functions push to this queue
    // in indexOf method go through this queue and execute functions
    // when value === target, stop and clean the queue
    constructor(arr, defferedTransformsList = []) {
        this.lazyArr = arr;
        this.defferedTransformsList = defferedTransformsList;
    }

    // map(fn) -> LazyArray
    map(fn) {
        return new LazyArray(this.lazyArr, [...this.defferedTransformsList, fn])
    }

    indexOf(target) {
        // O(n)
        for(let i = 0; i < this.lazyArr.length; i++) {
            let value = this.lazyArr[i];

            for(const fn of this.defferedTransformsList) {
                value = fn(value);
            }

            if(value === target) {
                return i;
            }
        }
        return -1;
    }
}

const base = new LazyArray([10, 20, 30, 40, 50]);

console.log(base.indexOf(30)); // 2
console.log(base.map(x => x * 2).indexOf(40)); // 1
console.log(base.map(x => x * 2).map(x => x + 10).indexOf(70)); // 2
console.log(base.map(x => x * 2).map(x => x + 10).indexOf(999)); // -1

const a = base.map(x => x + 5);
const b = base.map(x => x - 5);
console.log(a.indexOf(25)); // 1
console.log(b.indexOf(15)); // 1

const empty = new LazyArray([]);
console.log(empty.indexOf(1)); // -1
/** Typical expected cases
empty array
no match
duplicate values
multiple maps
no maps
negative values
large chains
branching (immutability) */

// How do you prove map is lazy?
// let calls = 0;
// const fn = x => { calls++; return x * 2; };

// const arr = new LazyArray([1,2,3]).map(fn);

// console.log(calls); // should be 0