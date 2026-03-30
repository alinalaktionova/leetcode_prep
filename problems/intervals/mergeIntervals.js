/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
// const merge = (intervals) => {
//     intervals.sort((a, b) => a[0] - b[0]);
//     const result = [];
//     for(let interval of intervals) {
//         if(result.length === 0 || result[result.length - 1][1] < interval[0]) {
//             result.push(interval);
//         } else {
//             result[result.length - 1][1] = Math.max(interval[1], result[result.length - 1][1]);
//         }
//     }
//     return result;
// };



const merge = (intervals) => {
    intervals.sort((a, b) => a[0] - b[0]);
    const result = [];
    for(let interval of intervals) {
        if(!result.length || result[result.length - 1][1] < interval[0]) {
            result.push(interval);
        } else {
            result[result.length - 1][1] = Math.max(interval[1], result[result.length - 1][1])
        }
    }

    return result;
}