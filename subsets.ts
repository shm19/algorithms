// =============================================================
// Subsets (Power Set)
// Pattern: recursive enumeration, STYLE A (return results up & combine)
// =============================================================
//
// Given an array of distinct numbers, return ALL possible subsets
// (the power set). Order doesn't matter, inside or out.
//
// Examples (input -> expected output, any order):
//   subsets([])      -> [[]]                               // edge: the empty set has ONE subset (itself)
//   subsets([1])     -> [[], [1]]
//   subsets([1,2])   -> [[], [1], [2], [1,2]]
//   subsets([1,2,3]) -> [[], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3]]   // 8 total
//
// Notice: an array of length k has 2^k subsets. (Sound familiar? It's
// the SAME shape as binary strings — each element is "in" or "out",
// exactly like a '1' or '0'.)
//
// -------------------------------------------------------------
// HINT (minimal — same Style A move you just used):
//   Trust the recursive call on the REST of the array (everything after
//   the first element). It hands you every subset of the rest. For each
//   of those, you have two choices about the first element: leave it out,
//   or put it in. What's the base case that seeds the list?
// -------------------------------------------------------------

function subsets(nums: number[]): number[][] {
  // TODO: your solution (Style A: recurse on the rest, then combine)
  return [];
}

// State your TIME and SPACE complexity here when done:
// Time:
// Space:

// --- test harness (don't edit) ---
function canon(list: number[][]): string {
  // canonicalize: sort each subset, then sort the list of subsets
  const inner = list.map((s) => JSON.stringify([...s].sort((a, b) => a - b)));
  return JSON.stringify(inner.sort());
}

const cases: [number[], number[][]][] = [
  [[], [[]]],
  [[1], [[], [1]]],
  [[1, 2], [[], [1], [2], [1, 2]]],
  [[1, 2, 3], [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]],
];

let passed = 0;
for (const [input, expected] of cases) {
  const result = subsets(input);
  const ok = canon(result) === canon(expected);
  if (ok) passed++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  subsets(${JSON.stringify(input)}) = ${JSON.stringify(result)}`
  );
  if (!ok) console.log(`        expected (any order): ${JSON.stringify(expected)}`);
}

// size check: subsets([1,2,3,4]) should have 2^4 = 16
const four = subsets([1, 2, 3, 4]);
const fourOk = four.length === 16;
if (fourOk) passed++;
console.log(`${fourOk ? "PASS" : "FAIL"}  subsets([1,2,3,4]).length = ${four.length} (expected 16)`);

console.log(`\n${passed}/${cases.length + 1} passed`);
