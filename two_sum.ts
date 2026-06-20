/*
Two Sum. Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. Exactly one solution exists; you can't use the same element twice.
twoSum([2,7,11,15], 9)  → [0,1]      // 2 + 7
twoSum([3,2,4], 6)      → [1,2]      // 2 + 4
twoSum([3,3], 6)        → [0,1]
Signature: function twoSum(nums: number[], target: number): number[]

When you paste, also tell me the time and space complexity of your solution.
*/

const array = [2, 7, 11, 15];
const target = 9;

console.log("code");
for (let i = 0; i < array.length; i++) {
  console.log("running 1");
  for (let j = i + 1; i < array.length - 1; j++) {
    console.log("running 2");
    console.log(array[i], array[j]);
    if (array[i] + array[j] === target) console.log(array[i], array[j]);
  }
}
