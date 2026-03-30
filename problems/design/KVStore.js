// KV Store with Load Monitoring
// Design a key-value store that supports basic operations and can also monitor system load over time.

// Load Monitoring
// Every put operation represents 1 unit of load.
// You need to track how many put operations occurred in a given time window.

class KVStore {
    constructor() {
        this.store = new Map();
        this.putTimestampsQueue = [];
        this.getTimestampsQueue = [];
        this.putHead = 0;
        this.getHead = 0;
    }

    // Store the value for the given key at a specific timestamp. 
    // If the key already exists, overwrite its value.
    put(key, value, timestamp) { 
        this.store.set(key, value);
        this.putTimestampsQueue.push(timestamp);
    }

    // Return the latest value associated with the key. 
    // Return null if the key does not exist.
    get(key, timestamp) {
        this.getTimestampsQueue.push(timestamp);
        if(!this.store.has(key)) {
            return null;
        }
        return this.store.get(key);
    }

    // Remove the key from the store if it exists.
    delete(key) {
        if(this.store.has(key)) {
            this.store.delete(key);
        }
    }

    measureGetLoad(lastSeconds, currentTimestamp) {
        const windowStart = currentTimestamp - lastSeconds;

        while(this.getTimestampsQueue.length - this.getHead > 0 && this.getTimestampsQueue[this.getHead] <= windowStart) {
            this.getHead++;
        }

        // 🔥 CLEANUP HERE
        if (this.getHead > 1000) {
            this.getTimestampsQueue = this.getTimestampsQueue.slice(this.getHead);
            this.getHead = 0;
        }

        return this.getTimestampsQueue.length - this.getHead;
    }

    // Return the number of put operations that occurred in the time interval: 
    // (currentTimestamp - lastSeconds, currentTimestamp] 
    // 👉 i.e., within the last lastSeconds seconds (inclusive of current time).
    measurePutLoad(lastSeconds, currentTimestamp) {
        const windowStart = currentTimestamp - lastSeconds;

        while(this.putTimestampsQueue.length - this.putHead > 0 && this.putTimestampsQueue[this.putHead] <= windowStart) {
            this.putHead++;
        }

        // 🔥 CLEANUP HERE
        if (this.putHead > 1000) {
            this.putTimestampsQueue = this.putTimestampsQueue.slice(this.putHead);
            this.putHead = 0;
        }

        return this.putTimestampsQueue.length - this.putHead;
    }
}

console.log("=== Test 1: Basic put/get ===");

const kv = new KVStore();

kv.put("a", 1, 1);
kv.put("b", 2, 2);

console.log(kv.get("a", 3)); // 1
console.log(kv.get("b", 4)); // 2
console.log(kv.get("c", 5)); // null