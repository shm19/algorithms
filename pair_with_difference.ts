/*
PAIR WITH DIFFERENCE K

Given an array of integers `nums` and an integer `k` (k >= 0),
return true if there exist two DISTINCT indices i and j such that:

    nums[i] - nums[j] === k

Otherwise return false.

Examples:
  hasPairWithDifference([5, 1, 9, 3], 4)   -> true   // 5 - 1 = 4   (also 9 - 5 = 4)
  hasPairWithDifference([1, 2, 3, 4], 10)  -> false  // no pair differs by 10
  hasPairWithDifference([8, 8], 0)         -> true   // 8 - 8 = 0, two distinct indices
  hasPairWithDifference([3, 7], 4)         -> true   // 7 - 3 = 4
  hasPairWithDifference([1, 5, 2], 3)      -> true   // 5 - 2 = 3

Hint to yourself (not the answer): for the current number x, what value would its
partner have to be so that the difference is exactly k? Can a Map/Set answer
"have I seen that partner?" in O(1)?  Watch the k = 0 case.

Goal: O(n) time. State your time + space complexity in a comment when done.
*/

function hasPairWithDifference(nums: number[], k: number): boolean {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (map.has(nums[i] - k) || map.has(nums[i] + k)) {
      return true;
    } else {
      map.set(nums[i], k);
    }
  }
  return false;
}

// --- test harness (don't edit) ---
console.log(hasPairWithDifference([5, 1, 9, 3], 4), "expected true");
console.log(hasPairWithDifference([1, 2, 3, 4], 10), "expected false");
console.log(hasPairWithDifference([8, 8], 0), "expected true");
console.log(hasPairWithDifference([3, 7], 4), "expected true");
console.log(hasPairWithDifference([1, 5, 2], 3), "expected true");
