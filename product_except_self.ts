/*
 * PRODUCT OF ARRAY EXCEPT SELF   (medium)
 * Pattern: ??? — figure it out. Ask me for a hint if you want one.
 *
 * Given an array `nums`, return an array `answer` where answer[i] is the product of
 * ALL the elements of nums EXCEPT nums[i].
 *
 * Examples:
 *   [1,2,3,4]        -> [24,12,8,6]      // 2*3*4=24, 1*3*4=12, 1*2*4=8, 1*2*3=6
 *   [2,3]            -> [3,2]
 *   [-1,1,0,-3,3]    -> [0,0,9,0,0]
 *   [1,0]            -> [0,1]
 *   [0,0]            -> [0,0]
 *   [5]              -> [1]              // product of "everything else" = empty product = 1
 *
 * Tricky edge cases: arrays containing one zero (only that index ends up non-zero),
 * arrays with two or more zeros (everything is zero), and the single-element array.
 *
 * CONSTRAINTS (these are the actual challenge):
 *   - You may NOT use division. (The obvious "total product / nums[i]" is banned —
 *     and it breaks on zeros anyway.)
 *   - Aim for O(n) time. The brute force (for each i, multiply all the others) is O(n²).
 *
 * When done: state time + space complexity in a comment.
 */

function productExceptSelf(nums: number[]): number[] {
  let leftPoitner = 0;
  let leftMultiplier = 1;

  let rightPointer = nums.length - 1;
  let rightMultipler = 1;

  let multiArrLeft: number[] = [];
  let multiArrRight: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    multiArrLeft.push(leftMultiplier);
    leftPoitner++;
    leftMultiplier *= nums[i];

    multiArrRight.push(rightMultipler);
    rightMultipler *= nums[rightPointer];
    rightPointer--;
    console.log(multiArrRight);
  }
  console.log(multiArrLeft);
  console.log(multiArrRight);
  const multiArray = multiArrLeft.map((e, i) => e * multiArrRight[multiArrRight.length - 1 - i]);
  return multiArray;
}

// --- test harness (don't edit) ---
const cases: { input: number[]; expected: number[] }[] = [
  { input: [1, 2, 3, 4], expected: [24, 12, 8, 6] },
  { input: [2, 3], expected: [3, 2] },
  { input: [-1, 1, 0, -3, 3], expected: [0, 0, 9, 0, 0] },
  { input: [1, 0], expected: [0, 1] },
  { input: [0, 0], expected: [0, 0] },
  { input: [5], expected: [1] },
];

let passed = 0;
for (const { input, expected } of cases) {
  const got = productExceptSelf([...input]);
  const ok = JSON.stringify(got) === JSON.stringify(expected);
  if (ok) passed++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  input=${JSON.stringify(input)}  got=${JSON.stringify(got)}  expected=${JSON.stringify(expected)}`,
  );
}
console.log(`\n${passed}/${cases.length} tests passed`);
