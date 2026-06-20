/*
TWO SUM II — SORTED INPUT   (pattern: two pointers — opposite ends)

Given an array `nums` that is SORTED in ascending order, and a `target`,
return the indices [i, j] (i < j) of the two numbers that add up to target.
Exactly one solution exists. Return 0-based indices.

Examples:
  twoSumSorted([2, 7, 11, 15], 9)   -> [0, 1]   // 2 + 7 = 9
  twoSumSorted([2, 3, 4], 6)        -> [0, 2]   // 2 + 4 = 6
  twoSumSorted([-3, 0, 3, 4], 0)    -> [0, 2]   // -3 + 3 = 0
  twoSumSorted([1, 2], 3)           -> [0, 1]
  twoSumSorted([1, 3, 5, 7, 9], 12) -> [1, 4]   // 3 + 9 = 12

Hint to yourself (not the answer): put one pointer `left` at the start and one
`right` at the end. Look at nums[left] + nums[right]:
  - if the sum is TOO BIG, which pointer should move, and which way?
  - if the sum is TOO SMALL, which one moves?
Because the array is sorted, each move provably rules out no valid answer.
No Map needed — aim for O(1) extra space.

Goal: O(n) time, O(1) extra space. State your time + space complexity in a comment when done.
*/

function twoSumSorted(nums: number[], target: number): number[] {
  let startPointer = 0;
  let endPointer = nums.length - 1;

  while (true) {
    const sum = nums[startPointer] + nums[endPointer];
    if (sum === target) return [startPointer, endPointer];

    if (sum < target) startPointer++;
    if (sum > target) endPointer--;
  }
}

// --- test harness (don't edit) ---
console.log(JSON.stringify(twoSumSorted([2, 7, 11, 15], 9)), "expected [0,1]");
console.log(JSON.stringify(twoSumSorted([2, 3, 4], 6)), "expected [0,2]");
console.log(JSON.stringify(twoSumSorted([-3, 0, 3, 4], 0)), "expected [0,2]");
console.log(JSON.stringify(twoSumSorted([1, 2], 3)), "expected [0,1]");
console.log(JSON.stringify(twoSumSorted([1, 3, 5, 7, 9], 12)), "expected [1,4]");
