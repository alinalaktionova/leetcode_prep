class SnapshotArray {
    constructor(length) {
        this.snapShotStore = new Map(); // index -> array of [snap_id, value] changes
        for(let i = 0; i < length; i++) {
            this.snapShotStore.set(i, [[0, 0]]);
        }
        this.currSnapId = 0;
    }
    set(index, val) {
        const arr = this.snapShotStore.get(index);
        const lastSnapIdx = arr[arr.length - 1][0];
        if(lastSnapIdx === this.currSnapId) {
            arr[arr.length - 1][1] = val;
        } else {
            arr.push([this.currSnapId, val]);
        }
    }

    snap() {
        this.currSnapId++;
        return this.currSnapId - 1;
    }

    get(index, snap_id) {
        const snapArray = this.snapShotStore.get(index);
        let left = 0;
        let right = snapArray.length - 1;
        while(left <= right) {
            const mid = Math.floor((right + left)/2);
            if(snapArray[mid][0] === snap_id) {
                return snapArray[mid][1];
            } else if (snapArray[mid][0] < snap_id) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        // left  = first snapshot > snap_id , right = last snapshot ≤ snap_id
        return snapArray[right][1];
    }
};