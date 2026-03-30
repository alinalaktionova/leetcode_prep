const ipToCIDR = (ip, n) => {
    // 1.convert the ip to regular number to do math
    // 2.find all CIDR blocks with greedy approach
    // 3.convert number to IP addresses + attach CIDR block
    let startOfTheBlock = convertIpToNumber(ip);
    const result = [];

    while(n > 0) {
        // Find the largest aligned block size we can start at "start"
        // Example: if start is aligned to 8, this may return 8
        let size = getBlockSize(startOfTheBlock);

        while(size > n) {
            size = size / 2;
        }

        // Convert block size into CIDR prefix
        // size 1  -> /32
        // size 2  -> /31
        // size 4  -> /30
        // size 8  -> /29
        const prefix = 32 - Math.log2(size);
        const cidrBlock = convertNumberToIp(startOfTheBlock) + `/${prefix}`;

        result.push(cidrBlock);

        // Move start forward by this whole block size
        // Example: if start is 8 and size is 4, next start becomes 12
        startOfTheBlock += size;
        // We covered "size" many IPs, so reduce remaining count
        n -= size;
    }

    return result;
};

const getBlockSize = (num) => {
    if(num === 0) return Math.pow(2, 32);
    let size = 1;
    while(num % 2 === 0) {
        size = size*2;
        num = num / 2;
    }
    return size;
}

const convertIpToNumber = (ip) => {
    const parts = ip.split(".").map(Number);
    if (parts.length !== 4 || parts.some(x => x < 0 || x > 255 || !Number.isInteger(x))) {
      throw new Error(`Invalid IP: ${ip}`);
    }

    return (
      parts[0] * 256 ** 3 +
      parts[1] * 256 ** 2 +
      parts[2] * 256 +
      parts[3]
    );
  }

const convertNumberToIp = (x) => {
    return [
      Math.floor(x / 256 ** 3) % 256,
      Math.floor(x / 256 ** 2) % 256,
      Math.floor(x / 256) % 256,
      x % 256,
    ].join(".");
}


//