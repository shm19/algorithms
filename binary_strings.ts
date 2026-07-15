// =============================================================
// Generate All Binary Strings of Length n
// Pattern: recursive enumeration, STYLE A (return paths up / build from results)
// =============================================================
//
// Return every binary string (made of '0' and '1') of length n,
// in any order.
//
// Examples (input -> expected output, order doesn't matter):
//   binaryStrings(0) -> [""]                         // edge: one empty string, NOT []
//   binaryStrings(1) -> ["0", "1"]
//   binaryStrings(2) -> ["00", "01", "10", "11"]
//   binaryStrings(3) -> ["000","001","010","011","100","101","110","111"]
//   binaryStrings(4) -> 16 strings total
//
// -------------------------------------------------------------
// HINT (minimal — same Style A shape as climbStairsPathsA):
//   Trust the recursive call: binaryStrings(n-1) hands you back the full
//   list of shorter strings. Your one job is to take each of those and
//   produce its longer versions. What's the base case that "seeds" the list?
// -------------------------------------------------------------

// n = 2
//
function binaryStrings(n: number): string[] {
  if (n === 0) return [""];

  const smaller = binaryStrings(n - 1); // USE this return value
  const results: string[] = [];

  for (const s of smaller) {
    // TODO: push s + "0" and s + "1"
    results.push(s.concat("0"));
    results.push(s.concat("1"));
  }

  return results;
}

// State your TIME and SPACE complexity here when done:
// Time:
// Space:

// --- test harness (don't edit) ---
function sortedKey(arr: string[]): string {
  return JSON.stringify([...arr].sort());
}

const cases: [number, string[]][] = [
  [0, [""]],
  [1, ["0", "1"]],
  [2, ["00", "01", "10", "11"]],
  [3, ["000", "001", "010", "011", "100", "101", "110", "111"]],
];

let passed = 0;
for (const [input, expected] of cases) {
  const result = binaryStrings(input);
  const ok = sortedKey(result) === sortedKey(expected);
  if (ok) passed++;
  console.log(`${ok ? "PASS" : "FAIL"}  binaryStrings(${input}) = ${JSON.stringify(result)}`);
  if (!ok) console.log(`        expected (any order): ${JSON.stringify(expected)}`);
}

// length check for n=4 (should be 16)
const four = binaryStrings(4);
const fourOk = four.length === 16;
if (fourOk) passed++;
console.log(`${fourOk ? "PASS" : "FAIL"}  binaryStrings(4).length = ${four.length} (expected 16)`);

console.log(`\n${passed}/${cases.length + 1} passed`);
