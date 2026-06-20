/*
LONGEST SUBSTRING WITHOUT REPEATING CHARACTERS   (pattern: sliding window)

Given a string `s`, return the LENGTH of the longest substring that contains
no repeating characters. A substring is a contiguous slice of the string.

Examples:
  lengthOfLongestSubstring("abcabcbb")  -> 3    // "abc"
  lengthOfLongestSubstring("bbbbb")     -> 1    // "b"
  lengthOfLongestSubstring("pwwkew")    -> 3    // "wke"
  lengthOfLongestSubstring("")          -> 0
  lengthOfLongestSubstring("au")        -> 2    // "au"
  lengthOfLongestSubstring("dvdf")      -> 3    // "vdf"

Minimal hint: it's a window [left, right] that you expand to the right, and
shrink from the left when the window becomes invalid. That's all you get.

Goal: O(n) time. State your time + space complexity in a comment when done.
(The "dvdf" case is the one that breaks naive attempts — make sure you handle it.)
*/

// first version
// function lengthOfLongestSubstring(s: string): number {
//   let tempStr = s.slice(0, 1);
//   let maxStr = tempStr;
//   for (let i = 1; i < s.length; i++) {
//     const firstRepCharIndex = tempStr.indexOf(s.charAt(i));
//     if (firstRepCharIndex !== -1) {
//       tempStr = tempStr.slice(firstRepCharIndex + 1);
//     }
//     tempStr = tempStr + s.charAt(i);
//     if (maxStr.length < tempStr.length) maxStr = tempStr;
//   }

//   return maxStr.length;
// }

// Version#2
function lengthOfLongestSubstring(s: string): number {
  let left = 0;
  let tempStr = new Map();
  let maxLen = 0;

  for (let i = 0; i < s.length; i++) {
    if (tempStr.has(s.charAt(i))) {
      left = tempStr.get(s.charAt(i)) + 1;
    }
    tempStr.set(s.charAt(i), i);

    maxLen = Math.max(maxLen, i - left + 1);
  }

  return maxLen;
}

// --- test harness (don't edit) ---
console.log(lengthOfLongestSubstring("abcabcbb"), "expected 3");
console.log(lengthOfLongestSubstring("bbbbb"), "expected 1");
console.log(lengthOfLongestSubstring("pwwkew"), "expected 3");
console.log(lengthOfLongestSubstring(""), "expected 0");
console.log(lengthOfLongestSubstring("au"), "expected 2");
console.log(lengthOfLongestSubstring("dvdf"), "expected 3");
