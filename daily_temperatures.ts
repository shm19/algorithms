/*
 * DAILY TEMPERATURES
 * Pattern: monotonic stack (new pattern)
 *
 * Given an array `temps` of daily temperatures, return an array `answer` where
 * answer[i] is the NUMBER OF DAYS you have to wait after day i to get a warmer
 * temperature. If there is no future day that is warmer, answer[i] = 0.
 *
 * Examples:
 *   [73,74,75,71,69,72,76,73]  ->  [1,1,4,2,1,1,0,0]
 *   [30,40,50,60]              ->  [1,1,1,0]
 *   [60,50,40,30]              ->  [0,0,0,0]
 *   [30,60,90]                 ->  [1,1,0]
 *   [70,70,70]                 ->  [0,0,0]      // equal is NOT warmer
 *   [55]                       ->  [0]
 *
 * Tricky edge case: equal temperatures don't count as "warmer", and a warmer
 * day can resolve a value several positions back (see index 2 -> waits 4 days).
 *
 * Constraint: aim for O(n). The brute force (for each day, scan forward) is O(n²).
 *
 * Hint: you can't resolve a day's answer until you later see something bigger.
 *       So park the unresolved days somewhere and revisit them when a bigger
 *       value shows up. What should you store about each parked day so you can
 *       compute "days waited"?
 *
 * When done: state time + space complexity in a comment below.
 */

function dailyTemperatures(temps: number[]): number[] {
  // TODO
  return [];
}

// --- test harness (don't edit) ---
const cases: { input: number[]; expected: number[] }[] = [
  { input: [73, 74, 75, 71, 69, 72, 76, 73], expected: [1, 1, 4, 2, 1, 1, 0, 0] },
  { input: [30, 40, 50, 60], expected: [1, 1, 1, 0] },
  { input: [60, 50, 40, 30], expected: [0, 0, 0, 0] },
  { input: [30, 60, 90], expected: [1, 1, 0] },
  { input: [70, 70, 70], expected: [0, 0, 0] },
  { input: [55], expected: [0] },
];

let passed = 0;
for (const { input, expected } of cases) {
  const got = dailyTemperatures([...input]);
  const ok = JSON.stringify(got) === JSON.stringify(expected);
  if (ok) passed++;
  console.log(`${ok ? "PASS" : "FAIL"}  input=${JSON.stringify(input)}  got=${JSON.stringify(got)}  expected=${JSON.stringify(expected)}`);
}
console.log(`\n${passed}/${cases.length} tests passed`);
