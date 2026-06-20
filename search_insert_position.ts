/*
 * SEARCH INSERT POSITION
 * ----------------------
 * Given a SORTED array of DISTINCT integers `nums` and a `target`, return the
 * index where target is found. If it isn't present, return the index where it
 * WOULD be inserted to keep the array sorted.
 *
 * Examples (input -> expected):
 *   ([1,3,5,6], 5)   -> 2     // found
 *   ([1,3,5,6], 2)   -> 1     // goes between 1 and 3
 *   ([1,3,5,6], 7)   -> 4     // bigger than everything -> append at the end
 *   ([1,3,5,6], 0)   -> 0     // smaller than everything -> front
 *   ([1],        0)  -> 0
 *   ([],         5)  -> 0     // tricky edge: empty array
 *
 * CONSTRAINT: must run in O(log n) time. A left-to-right scan is too slow and
 * will not count. That constraint is your only hint — let it tell you the shape
 * of the solution.
 *
 * When you're done, write your time + space complexity in a comment below.
 */

function searchInsert(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  let middle = 0;
  while (left <= right) {
    middle = Math.floor((right + left) / 2);
    if (nums[middle] === target) return middle;
    else if (nums[middle] < target) left = middle + 1;
    else right = middle - 1;
  }
  return left;
}

// --- test harness (don't edit) ---
const cases: [number[], number, number][] = [
  [[1, 3, 5, 6], 5, 2],
  [[1, 3, 5, 6], 2, 1],
  [[1, 3, 5, 6], 7, 4],
  [[1, 3, 5, 6], 0, 0],
  [[1], 0, 0],
  [[], 5, 0],
];

let passed = 0;
cases.forEach(([nums, target, expected], i) => {
  const got = searchInsert(nums, target);
  const ok = got === expected;
  if (ok) passed++;
  console.log(
    `${ok ? "PASS" : "FAIL"} case ${i + 1}: searchInsert([${nums}], ${target}) = ${got}, expected ${expected}`,
  );
});
console.log(`\n${passed}/${cases.length} passed`);
