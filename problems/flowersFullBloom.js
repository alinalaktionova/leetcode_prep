const fullBloomFlowers = (flowers, people) => {
    // Step 1: separate start and end times
    const startTimes = flowers.map(([start]) => start).sort((a, b) => a - b);
    const endTimes = flowers.map(([, end]) => end).sort((a, b) => a - b);

    // 🔍 Finds how many values are <= target
    // (i.e., how many flowers have started by this time)
    const countStartedBy = (arr, time) => {
        let left = 0;
        let right = arr.length;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (arr[mid] <= time) {
                left = mid + 1; // move right to include more
            } else {
                right = mid;
            }
        }

        // left = number of elements <= time
        return left;
    };

    // 🔍 Finds how many values are < target
    // (i.e., how many flowers already ended before this time)
    const countEndedBefore = (arr, time) => {
        let left = 0;
        let right = arr.length;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (arr[mid] < time) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        // left = number of elements < time
        return left;
    };

    // Step 2: answer for each person
    return people.map((arrivalTime) => {
        const flowersStarted = countStartedBy(startTimes, arrivalTime);
        const flowersEnded = countEndedBefore(endTimes, arrivalTime);

        // Flowers in bloom = started - ended
        return flowersStarted - flowersEnded;
    });
};