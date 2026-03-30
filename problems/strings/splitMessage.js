// 🧠 Super Simple Strategy
// Try possible number of parts b = 1 → n
// 
// For each b, check:
// 👉 “Can all parts together hold the whole message?”
// Once you find a valid b, build the answer
// 
// 💡 Key Insight (important!)
// Each part has:
// available space = limit - length of "<a/b>"
// And:
// "<a/b>" length = digits(a) + digits(b) + 3

function splitMessage(message, limit) {
    const n = message.length;
  
    // helper: count digits of a number
    const digits = (num) => String(num).length;
  
    // Try every possible number of parts
    for (let b = 1; b <= n; b++) {
      let totalCapacity = 0;
  
      // digits of total parts (used in every suffix)
      const lenB = digits(b);
  
      // Step 1: check if this b works
      for (let a = 1; a <= b; a++) {
        // length of suffix "<a/b>"
        const suffixLength = digits(a) + lenB + 3;
  
        // how many message chars we can put in this part
        const capacity = limit - suffixLength;
  
        // if no space left → impossible
        if (capacity <= 0) {
          totalCapacity = 0;
          break;
        }
  
        totalCapacity += capacity;
      }
  
      // if total capacity is not enough → try bigger b
      if (totalCapacity < n) continue;
  
      // Step 2: build result
      const result = [];
      let index = 0;
  
      for (let a = 1; a <= b; a++) {
        const suffix = `<${a}/${b}>`;
  
        // how many chars we can take for this part
        const capacity = limit - suffix.length;
  
        // take slice from message
        const chunk = message.slice(index, index + capacity);
  
        result.push(chunk + suffix);
  
        index += capacity;
  
        // stop if message is fully used
        if (index >= n) break;
      }
  
      return result;
    }
  
    // no valid split found
    return [];
  }