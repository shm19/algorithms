/*
 * MERGE INTERVALS   (medium)
 * Pattern: ??? — figure it out. Ask me for a hint if you want one.
 *
 * You're given an array of intervals, each `[start, end]`. Merge all overlapping
 * intervals and return the resulting list. Two intervals overlap if they share any
 * point, INCLUDING just touching at an endpoint (e.g. [1,4] and [4,5] -> [1,5]).
 * Return the merged intervals sorted by start.
 *
 * Examples:
 *   [[1,3],[2,6],[8,10],[15,18]]  -> [[1,6],[8,10],[15,18]]
 *   [[1,4],[4,5]]                 -> [[1,5]]        // touching endpoints merge
 *   [[1,4],[2,3]]                 -> [[1,4]]        // [2,3] fully inside [1,4]
 *   [[1,4],[0,0]]                 -> [[0,0],[1,4]]  // NOTE: input is NOT sorted
 *   [[1,4],[0,4]]                 -> [[0,4]]        // also NOT sorted
 *   [[1,4],[5,6]]                 -> [[1,4],[5,6]]  // no overlap, keep both
 *   [[1,4]]                       -> [[1,4]]
 *   []                            -> []
 *
 * Tricky edge cases: the input is NOT guaranteed sorted; intervals can be fully
 * contained in another; intervals that merge can cascade (a merged interval may then
 * overlap the next one); touching at a single point counts as overlapping.
 *
 * When done: state time + space complexity in a comment.
 */

// [1, 3],
// [2, 6],
// [8, 10],
// [15, 18],
function mergeIntervals(intervals: number[][]): number[][] {
  // 1, 5 - 2 , 4
  function checkOverlap(firstTime, secondTime) {
    console.log(firstTime, secondTime);
    if (firstTime[1] >= secondTime[0] && firstTime[1] <= secondTime[1]) return true;
    if (firstTime[0] <= secondTime[0] && firstTime[1] >= secondTime[1]) return true;
    return false;
  }
  if (!intervals.length) return [];
  intervals = intervals.sort((a, b) => a[0] - b[0]);
  const results: number[][] = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    console.log(i, intervals);
    if (checkOverlap(results[results.length - 1], intervals[i])) {
      results[results.length - 1] = [
        Math.min([i][0], results[results.length - 1][0]),
        Math.max(intervals[i][1], results[results.length - 1][1]),
      ];
    } else {
      results.push(intervals[i]);
    }
  }
  return results;
}

// --- test harness (don't edit) ---
const cases: { input: number[][]; expected: number[][] }[] = [
  {
    input: [
      [1, 3],
      [2, 6],
      [8, 10],
      [15, 18],
    ],
    expected: [
      [1, 6],
      [8, 10],
      [15, 18],
    ],
  },
  {
    input: [
      [1, 4],
      [4, 5],
    ],
    expected: [[1, 5]],
  },
  {
    input: [
      [1, 4],
      [2, 3],
    ],
    expected: [[1, 4]],
  },
  {
    input: [
      [1, 4],
      [0, 0],
    ],
    expected: [
      [0, 0],
      [1, 4],
    ],
  },
  {
    input: [
      [1, 4],
      [0, 4],
    ],
    expected: [[0, 4]],
  },
  {
    input: [
      [1, 4],
      [5, 6],
    ],
    expected: [
      [1, 4],
      [5, 6],
    ],
  },
  { input: [[1, 4]], expected: [[1, 4]] },
  { input: [], expected: [] },
  // cascade: [1,5] merges [2,4] then still reaches [5,7]
  {
    input: [
      [1, 5],
      [2, 4],
      [5, 7],
    ],
    expected: [[1, 7]],
  },
];

let passed = 0;
for (const { input, expected } of cases) {
  const copy = input.map((iv) => [...iv]);
  const got = mergeIntervals(copy);
  const ok = JSON.stringify(got) === JSON.stringify(expected);
  if (ok) passed++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  input=${JSON.stringify(input)}  got=${JSON.stringify(got)}  expected=${JSON.stringify(expected)}`,
  );
}
console.log(`\n${passed}/${cases.length} tests passed`);
