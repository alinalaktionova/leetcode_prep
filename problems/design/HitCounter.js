/* Design a hit counter which counts the number of hits received in the past 5 minutes (i.e., the past 300 seconds).

Your system should accept a timestamp parameter (in seconds granularity), and you may assume that calls are being made to the system in chronological order (i.e., timestamp is monotonically increasing). Several hits may arrive roughly at the same time.

Implement the HitCounter class:

HitCounter() Initializes the object of the hit counter system.
void hit(int timestamp) Records a hit that happened at timestamp (in seconds). Several hits may happen at the same timestamp.
int getHits(int timestamp) Returns the number of hits in the past 5 minutes from timestamp (i.e., the past 300 seconds).
 */

class HitCounter {
    constructor() {
        // use bucket sof fixed size
        // Buckets are reused, so each one stores only the latest timestamp and its hit count.
        this.counts = new Array(300).fill(0); 
        this.timestamps = new Array(300).fill(0); 
    }

    hit(timestamp) {
        const bucketIndex = timestamp % 300;
          // If this bucket is from an old timestamp, reset it
        if(this.timestamps[bucketIndex] !== timestamp) { // this means we got update for this bucket in last 300 sec
            this.timestamps[bucketIndex] = timestamp;
            this.counts[bucketIndex] = 1;
        } else {
            // Same second, just increment hit count
            this.counts[bucketIndex]++;
        }
    }

    getHits(timestamp) {
        let totalHits = 0;
        for(let i = 0; i < 300; i++) {
            // Count this bucket only if it is within the last 300 seconds
            if(timestamp - this.timestamps[i] < 300) {
                totalHits += this.counts[i];
            }
        }
        return totalHits;
    }
}

const counter = new HitCounter();

counter.hit(1);

console.log(counter.getHits(300)); // 1
console.log(counter.getHits(301)); // 0  <-- easy to get wrong

for (let i = 1; i <= 600; i++) {
    counter.hit(i);
}

console.log(counter.getHits(600)); // 300 (only last 300 seconds)