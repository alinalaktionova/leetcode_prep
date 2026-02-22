/**
 * @param {number[][]} bookings
 * @param {number} n
 * @return {number[]}
 */
// const corpFlightBookings = (bookings, n) => {
//     const result = new Array(n).fill(0);
//     for(let booking of bookings) {
//         for(let i = booking[0]-1; i < booking[1]; i++) {
//             result[i] += booking[2];
//         }
//     }

//     console.log('result', result);
//     return result;
// };

const corpFlightBookings = (bookings, n) => {
    //diff array + prefix sum
    const diffArray = new Array(n + 2).fill(0);

    for(let [start, end, seats] of bookings) {
        diffArray[start] += seats;
        diffArray[end + 1] -= seats;
    }

    const answer = [];
    let sum = 0;

    for(let i = 1; i <= n; i++) {
        sum += diffArray[i];
        answer[i - 1] = sum;
    }

    return answer;
};