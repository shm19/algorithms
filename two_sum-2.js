/*
Two Sum. Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. Exactly one solution exists; you can't use the same element twice.
twoSum([2,7,11,15], 9)  → [0,1]      // 2 + 7
twoSum([3,2,4], 6)      → [1,2]      // 2 + 4
twoSum([3,3], 6)        → [0,1]
Signature: function twoSum(nums: number[], target: number): number[]

When you paste, also tell me the time and space complexity of your solution.
*/

// const array = [2, 7, 11, 15];
// const target = 9;

// const array = [3, 2, 4];
// const target = 6;

// const array = [3, 3];
// const target = 6;

// for (let i = 0; i < array.length - 1; i++) {
//   for (let j = i + 1; j < array.length; j++) {
//     if (array[i] + array[j] === target) console.log(array[i], array[j]);
//   }
// }

// this output is o(n^2) with space of using i,j -> but in loop so I don't know the space but it took 7 minute

// since I need to try every combination I think I can not use other method

// lets test with the map since its o(1) retrive

// const array = [2, 7, 11, 15];
// const target = 9;

// for (let i = 0; i < array.length; i++) {
//   const j = array.slice(i).find((e) => target - array[i] === e);
//   if (j) {
//     console.log(array[i], j);
//   }
// }

const array = [3, 2, 4];
const target = 6;

// const array = [3, 3];
// const target = 6;

// const map = new Map();
// array.forEach((e, i) => map.set(e, i));
// console.log(map);

// for ([i, j] of map.entries()) {
//   if (map.get(target - i) && map.get(target - i) !== j) {
//     console.log(map.get(target - i), j);
//     break;
//   }
// }

// for each (value, i):
//     if map.has(target - value):  return [ map.get(target - value), i ]
//     else:                        map.set(value, i)

const map = new Map();
for (let i = 0; i < array.length; i++) {
  if (map.has(target - array[i])) {
    console.log(i, map.get(target - array[i]));
  } else {
    map.set(array[i], i);
  }
}
