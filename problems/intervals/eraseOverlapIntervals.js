// Given an array of intervals intervals where intervals[i] = [starti, endi], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.
// Note that intervals which only touch at a point are non-overlapping. For example, [1, 2] and [2, 3] are non-overlapping.

const eraseOverlapIntervals = (intervals) => {
    if(intervals.length < 2) {
        return 0;
    }
    // sort intervals by ascending
    intervals.sort((a, b) => a[1] - b[1] || a[0] - b[0]);

    let result = 0;
    let prevEndInterval = intervals[0][1];

    for(let i = 1; i < intervals.length; i++) {
        const [start, end] = intervals[i];
        if(start < prevEndInterval) {
            result++;
        } else {
            prevEndInterval = end;
        }
    }
    
    return result;
}