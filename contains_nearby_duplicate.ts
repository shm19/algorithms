/*
CONTAINS NEARBY DUPLICATE

Given an array of integers `nums` and an integer `k`, return true if there are
two DISTINCT indices i and j such that:
    nums[i] === nums[j]   AND   the index gap |i - j| <= k

Otherwise return false.

Examples:
  containsNearbyDuplicate([1, 2, 3, 1], 3)        -> true   // the two 1s are at indices 0 and 3, gap 3 <= 3
  containsNearbyDuplicate([1, 0, 1, 1], 1)        -> true   // 1s at indices 2 and 3, gap 1 <= 1
  containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2)  -> false  // duplicates exist but nearest gap is 3 > 2
  containsNearbyDuplicate([99], 0)                -> false  // only one element, no pair
  containsNearbyDuplicate([4, 4], 0)              -> false  // duplicate but gap is 1 > 0

Hint to yourself (not the answer): the twist vs. the last problem is that now the
VALUE you store in the map matters. When you see a number, what do you want to
remember about WHERE you last saw it? When you encounter the same number again,
how do you check if it's "near enough"? Update what you stored as you go.

Goal: O(n) time. State your time + space complexity in a comment when done.
*/

function containsNearbyDuplicate(nums: number[], k: number): boolean {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (map.has(nums[i]) && i - map.get(nums[i]) <= k) {
      return true;
    } else {
      map.set(nums[i], i);
    }
  }
  return false;
}

// --- test harness (don't edit) ---
console.log(containsNearbyDuplicate([1, 2, 3, 1], 3), "expected true");
console.log(containsNearbyDuplicate([1, 0, 1, 1], 1), "expected true");
console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2), "expected false");
console.log(containsNearbyDuplicate([99], 0), "expected false");
console.log(containsNearbyDuplicate([4, 4], 0), "expected false");
