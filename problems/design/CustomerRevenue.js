class MyHeap {
    constructor(compare) {
        this.data = [];
        this.compare = compare;
    }

    size() {
        return this.data.length;
    }

    push(val) {
        this.data.push(val);
        let i = this.data.length - 1;
        while(i > 0) {
            const p = Math.floor((i - 1)/2);

            if(p >= 0 && this.compare(this.data[i], this.data[p])) {
                [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
                i = p;
            } else {
                break;
            }
        }
    }

    pop() {
        if(this.data.length <= 1) return this.data.pop();
        const top = this.data[0];
        this.data[0] = this.data.pop();
        let i = 0;
        while(true) {
            let best = i;
            const left = 2*i + 1;
            const right = 2*i + 2;

            if(left < this.data.length && this.compare(this.data[left], this.data[best])) best = left;
            if(right < this.data.length && this.compare(this.data[right], this.data[best])) best = right;

            if(best === i) break;

            [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
            i = best;
        }

        return top;
    }
}

class CustomerRevenueSystem {
    constructor() {
      this.nextId = 1;
      this.customersRevenue = new Map();
      this.parentMap = new Map(); // for chain of refferrals
    }
  
    insert(revenue, referrerID = null) {
      const newId = this.nextId++;
  
      if (referrerID !== null && !this.customersRevenue.has(referrerID)) {
        throw new Error(`Referrer ${referrerID} does not exist`);
      }
      
      this.customersRevenue.set(newId, revenue);
      this.parentMap.set(newId, referrerID);

      let currReferrerId = referrerID;
      while(currReferrerId !== null) {
        this.customersRevenue.set(currReferrerId, this.customersRevenue.get(currReferrerId) + revenue);
        currReferrerId = this.parentMap.get(currReferrerId) ?? null;
      }

      return newId;
    }
  
    get_k_lowest_revenue(k, minRevenue) {
      if (k <= 0) return [];
  
      const maxHeap = new MyHeap((a, b) => a[1] > b[1]);
  
      for (const entry of this.customersRevenue) {
        console.log('entry', entry);
        if (entry[1] >= minRevenue) {
            maxHeap.push(entry);
            if(maxHeap.size() > k) {
                maxHeap.pop();
            }
        }
      }
      
      const result = [];
      while(maxHeap.size() > 0) {
        result.push(maxHeap.pop()[0])
      }
      return result.reverse();
    }
 }


const system = new CustomerRevenueSystem();

const id1 = system.insert(100);
const id2 = system.insert(40);
const id3 = system.insert(30, id1);
const id4 = system.insert(70);

console.log(id1); // 1
console.log(id2); // 2
console.log(id3); // 3
console.log(id4); // 4

console.log(system.get_k_lowest_revenue(2, 50));
// [ { id: 4, revenue: 70 }, { id: 1, revenue: 130 } ]

console.log(system.get_k_lowest_revenue(3, 30));
// [ { id: 3, revenue: 30 }, { id: 2, revenue: 40 }, { id: 4, revenue: 70 } ]

/**
 * You cannot make it truly O(1) in the general case.
    Even if k is fixed and tiny, the query still depends on minRevenue, 
    so you need at least some way to find the first eligible customer. 
    The best clean general solution is a sorted structure giving 
    O(log n) for k = 1, or O(log n + k) in general.
 */