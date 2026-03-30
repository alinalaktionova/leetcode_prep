// 📌 Problem: Build a Task Queue with Retry
// Design and implement a task queue that processes asynchronous tasks sequentially.

// The queue should accept tasks via a method like:
// add(task: () => Promise<any>): Promise<any>
// Each task is an asynchronous function returning a Promise.
// Sequential execution
// Tasks must be executed one at a time (no parallel execution).
// The order of execution must match the order in which tasks were added.

class TaskQueue {
    // {
    //    task: () => Promise
    //    retries: number
    //    resolve: () => {}
    //    reject: () => {}
    // }
    constructor() {
        this.queue = [];
        this.isProcessing = false;
    }

    add(task) {
        return new Promise((resolve, reject) => {
            const queueTask = {
                task,
                retries: 0,
                resolve,
                reject
            }
            this.queue.push(queueTask);

            this.processQueue();
        })
    }

    async processQueue() {
        if(this.isProcessing) return;
        this.isProcessing = true;
        while(this.queue.length > 0) {
            const item = this.queue.shift();

            try {
                const result = await item.task();
                item.resolve(result);
            } catch (e) {
                if(item.retries <= 3) {
                    item.retries += 1;
                    this.queue.push(item);
                } else {
                    item.reject(e);
                }
            }
        }
        this.isProcessing = false;
    }
}