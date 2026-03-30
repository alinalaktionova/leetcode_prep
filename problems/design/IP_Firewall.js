/**
 * Problem restatement

    You are given rules like:
    [
        ["ALLOW", "192.168.1.100"],
        ["DENY",  "192.168.1.0/24"],
        ["ALLOW", "192.168.0.0/16"],
        ["DENY",  "0.0.0.0/0"]
    ]

    And queries like:
    "192.168.1.50"

    Rules are checked in order.
    -first matching rule wins
    -plain IP means /32
    -if nothing matches, return DENY by default
 */

class IpFirewall {
    constructor(rules) {
        this.rules = rules.map(([action, cidrBlock]) => {
            const [parts, prefix] = cidrBlock.split('/');
            return {
                action,
                parts: parts.split('.').map(val => Number(val)),
                prefix: prefix === undefined ? 32 : Number(prefix)
            }
        })
    }

    query(ip) {
        const parts = ip.split('.').map(val => Number(val));

        for(const rule of this.rules) {
            if(this.matches(parts, rule.parts, rule.prefix)) {
                return rule.action;
            }
        }
        return "DENY";
    }

    matches(queryParts, ruleParts, prefix) {
        const numberOfPartsToMatch = Math.floor(prefix/8);
        const remainingBits = prefix % 8;

        for(let i = 0; i < numberOfPartsToMatch; i++) {
            if(ruleParts[i] !== queryParts[i]) return false;
        }

        // all parts match
        if(remainingBits === 0) return true;

        // Binary:    00000000 → 11111111
        //XXXX____   (X = must match, _ = ignore)
        /**
         * 🔥 Another example (to make it click)
            Rule:v10.0.0.0/10
            10 bits → 8 bits + 2 bits
            remainingBits = 2
            bucket = 2^(8-2) = 64

            Groups:
            0–63     → group 0
            64–127   → group 1
            128–191  → group 2
            192–255  → group 3
         */
        const bucket = Math.pow(2, 8 - remainingBits);
        const idxOfPartialMatch = numberOfPartsToMatch;

        const queryGroup = Math.floor(queryParts[idxOfPartialMatch]/bucket);
        const ruleGroup = Math.floor(ruleParts[idxOfPartialMatch]/bucket);

        return queryGroup === ruleGroup;
    }
}

const ipFirewall = new IpFirewall([
    ["ALLOW", "192.168.1.100"],
    ["DENY",  "192.168.1.0/24"],
    ["ALLOW", "192.168.0.0/16"],
    ["DENY",  "0.0.0.0/0"]
  ]);

console.log(ipFirewall.query('192.168.1.50')); // "ALLOW"

/**
 * ❓ “Can we optimize for many queries?”
 * Say:
    Yes, instead of scanning all rules each time, 
    we can build a prefix-based structure (like a trie) to reduce lookup to constant time. 
    But I’d first confirm constraints before implementing it.

👉 That’s enough 80% of the time.

❓ “How to check whole CIDR block?”

    Say:
    That becomes a range problem. I would convert CIDR into numeric ranges 
    and check coverage instead of single IP matching.
*/



// Time complexity O(QR)

// For a small number of queries, I would keep the current O(R) scan because it is simple and correct. 
// If I expect many repeated queries, I would consider a trie to preprocess CIDR prefixes and reduce lookup time. 
// The main caveat is that this problem uses first-match-wins rather than longest-prefix-match, 
// so the trie would need to store original rule order as well.


const fw1 = new IpFirewall([
    ["ALLOW", "192.168.1.100"]
  ]);
  
  console.log(fw1.query("192.168.1.100")); // ALLOW
  console.log(fw1.query("192.168.1.101")); // DENY

  const fw2 = new IpFirewall([
    ["ALLOW", "10.0.0.0/8"]
  ]);
  
  console.log(fw2.query("192.168.1.1")); // DENY


  const fw3 = new IpFirewall([
    ["DENY",  "192.168.0.0/16"],
    ["ALLOW", "192.168.1.1"]
  ]);
  
  console.log(fw3.query("192.168.1.1")); // DENY

  const fw6 = new IpFirewall([
    ["DENY", "0.0.0.0/0"]
  ]);
  
  console.log(fw6.query("1.2.3.4"));       // DENY
  console.log(fw6.query("192.168.1.1"));   // DENY
  console.log(fw6.query("255.255.255.255"));// DENY