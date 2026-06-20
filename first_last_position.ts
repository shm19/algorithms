/*
 * FIND FIRST AND LAST POSITION OF ELEMENT IN SORTED ARRAY
 * -------------------------------------------------------
 * Given a SORTED array `nums` (may contain DUPLICATES) and a `target`, return
 * the starting and ending index of target as [first, last].
 * If target is not in the array, return [-1, -1].
 *
 * Examples (input -> expected):
 *   ([5,7,7,8,8,10], 8)  -> [3, 4]
 *   ([5,7,7,8,8,10], 7)  -> [1, 2]
 *   ([5,7,7,8,8,10], 6)  -> [-1, -1]   // not present
 *   ([1],            1)  -> [0, 0]
 *   ([2,2,2,2,2],    2)  -> [0, 4]     // tricky: all the same
 *   ([],             0)  -> [-1, -1]   // tricky: empty
 *
 * CONSTRAINT: must run in O(log n) time. (So no scanning outward from a found
 * index — in [2,2,2,2,2] that scan is O(n).) That constraint is your only hint.
 *
 * When you're done, write your time + space complexity in a comment below.
 */

function binarySearchHelper(nums: number[], target: number, isLeftest: boolean = true): number {
  let left = 0;
  let right = nums.length - 1;
  let result = -1;
  while (left <= right) {
    const middle = Math.floor((right + left) / 2);
    console.log(left, middle, right);
    if (target === nums[middle]) {
      result = middle;
      if (isLeftest) right = middle - 1;
      else left = middle + 1;
      console.log("update inside match", left, middle, right, result);
    }
    if (target > nums[middle]) left = middle + 1;
    if (target < nums[middle]) right = middle - 1;
  }
  return result;
}

function searchRange(nums: number[], target: number): [number, number] {
  let result: [number, number] = [-1, -1];
  result[0] = binarySearchHelper(nums, target);
  result[1] = binarySearchHelper(nums, target, false);
  return result;
}

// --- test harness (don't edit) ---
const cases: [number[], number, [number, number]][] = [
  [[5, 7, 7, 8, 8, 10], 8, [3, 4]],
  [[5, 7, 7, 8, 8, 10], 7, [1, 2]],
  [[5, 7, 7, 8, 8, 10], 6, [-1, -1]],
  [[1], 1, [0, 0]],
  [[2, 2, 2, 2, 2], 2, [0, 4]],
  [[], 0, [-1, -1]],
];

let passed = 0;
cases.forEach(([nums, target, expected], i) => {
  const got = searchRange(nums, target);
  const ok = got[0] === expected[0] && got[1] === expected[1];
  if (ok) passed++;
  console.log(
    `${ok ? "PASS" : "FAIL"} case ${i + 1}: searchRange([${nums}], ${target}) = [${got}], expected [${expected}]`,
  );
});
console.log(`\n${passed}/${cases.length} passed`);
