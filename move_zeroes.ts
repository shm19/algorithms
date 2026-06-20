/*
MOVE ZEROES   (pattern: two pointers — fast/slow "read & write")

Given an array `nums`, move all 0s to the END while keeping the relative order
of the non-zero elements. Do it IN PLACE (mutate nums; don't return a new array).

Examples:
  [0, 1, 0, 3, 12]  ->  [1, 3, 12, 0, 0]
  [0, 0, 1]         ->  [1, 0, 0]
  [1, 2, 3]         ->  [1, 2, 3]      // nothing to move
  [0, 0, 0]         ->  [0, 0, 0]
  [4]               ->  [4]

Hint to yourself (not the answer): keep a "write" index that marks where the next
NON-zero value should go. Walk a "read" index across the whole array; every time
read finds a non-zero, place it at write and advance write. After the read pass,
everything from write to the end should become 0. (No Map needed — aim for O(1) extra space.)

Goal: O(n) time, O(1) extra space. State your time + space complexity in a comment when done.
*/

function moveZeroes(nums: number[]): void {
  let writePointer = 0;

  for (let readPointer = 0; readPointer < nums.length; readPointer++) {
    if (nums[readPointer] != 0) {
      nums[writePointer] = nums[readPointer];
      writePointer++;
    }
  }
  for (let i = writePointer; i < nums.length; i++) nums[i] = 0;
}

// --- test harness (don't edit) ---
function run(arr: number[]) {
  moveZeroes(arr);
  console.log(JSON.stringify(arr));
}
run([0, 1, 0, 3, 12]); // expected [1,3,12,0,0]
run([0, 0, 1]); // expected [1,0,0]
run([1, 2, 3]); // expected [1,2,3]
run([0, 0, 0]); // expected [0,0,0]
run([4]); // expected [4]
