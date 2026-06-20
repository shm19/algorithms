// =============================================================
// Climbing Stairs
// Pattern: Dynamic Programming (your first DP rep)
// =============================================================
//
// You're climbing a staircase with `n` steps. Each time you can
// climb either 1 step or 2 steps. How many DISTINCT ways are there
// to reach the top (step n)?
//
// Examples (input -> expected output):
//   climbStairs(1) -> 1     // [1]
//   climbStairs(2) -> 2     // [1,1] or [2]
//   climbStairs(3) -> 3     // [1,1,1] [1,2] [2,1]
//   climbStairs(4) -> 5     // [1,1,1,1] [1,2,1] [2,1,1] [1,1,2] [2,2]
//   climbStairs(5) -> 8
//   climbStairs(45) -> 1836311903   // must return FAST — see hint
//
// Tricky edge case:
//   climbStairs(0) -> 1     // one way to "stand still": take no steps
//
// -------------------------------------------------------------
// HINT (minimal — resist reading further than you need):
//   To land on step n, your LAST move was either a 1-step (from n-1)
//   or a 2-step (from n-2). That's the whole relationship.
//   You just learned to "trust the recursive call" — start there.
//   Then look at n=45: why does the naive version crawl, and what's
//   the smallest change that fixes it? That question IS dynamic programming.
// -------------------------------------------------------------

type Memo = { [key: number]: number };

function climbStairs(n: number, memo: Memo = {}): number {
  if (n in memo) return memo[n];
  if (n < 0) return 0;
  if (n === 0) {
    return 1;
  }

  const result1 = climbStairs(n - 1, memo);
  memo[n - 1] = result1;
  const result2 = climbStairs(n - 2, memo);
  memo[n - 2] = result2;
  return result1 + result2;
}

// State your TIME and SPACE complexity here when done:
// Time:
// Space:

// --- test harness (don't edit) ---
const cases: [number, number][] = [
  [1, 1],
  [2, 2],
  [3, 3],
  [4, 5],
  [5, 8],
  [0, 1],
  [45, 1836311903],
];

let passed = 0;
for (const [input, expected] of cases) {
  const start = Date.now();
  const result = climbStairs(input);
  const ms = Date.now() - start;
  const ok = result === expected;
  if (ok) passed++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  climbStairs(${input}) = ${result}  (expected ${expected})  [${ms}ms]`,
  );
}
console.log(`\n${passed}/${cases.length} passed`);

// =============================================================
// REFERENCE: returning the ACTUAL PATHS (not the count)
// =============================================================
// Note: there are climbStairs(n) paths, so this is inherently
// exponential — memoization does NOT help when you enumerate.
// A path like [2,1,1] means: a 2-step, then a 1-step, then a 1-step.

// ---- Style A: return paths UP (functional, no shared state) ----
// Each call returns an array-of-paths. Combine = concat the two
// child lists, prepending the move that led to each.
function climbStairsPathsA(n: number): number[][] {
  if (n < 0) return []; // dead end: zero paths
  if (n === 0) return [[]]; // arrived: exactly one path, the empty one

  const fromOne = climbStairsPathsA(n - 1); // paths reaching n-1
  const fromTwo = climbStairsPathsA(n - 2); // paths reaching n-2

  const paths: number[][] = [];
  for (const p of fromOne) paths.push([1, ...p]); // we took a 1-step first
  for (const p of fromTwo) paths.push([2, ...p]); // we took a 2-step first
  return paths;
}

// ---- Style B: accumulator + BACKTRACKING (the template to learn) ----
// Carry one `current` path and a shared `results`. Push a move,
// recurse, then POP it back off (that pop = the backtrack).
function climbStairsPathsB(n: number): number[][] {
  const results: number[][] = [];
  const current: number[] = [];

  function backtrack(remaining: number): void {
    if (remaining < 0) return; // dead end, abandon this branch
    if (remaining === 0) {
      results.push([...current]); // COPY — current keeps mutating after this
      return;
    }
    for (const step of [1, 2]) {
      current.push(step); // choose
      backtrack(remaining - step); // explore
      current.pop(); // un-choose (backtrack)
    }
  }

  backtrack(n);
  return results;
}

// ---- demo ----
// console.log("\nPaths for n=4 (Style A):", JSON.stringify(climbStairsPathsA(4)));
console.log("Paths for n=4 (Style B):", JSON.stringify(climbStairsPathsB(2)));
console.log("Count A:", climbStairsPathsA(4).length, " Count B:", climbStairsPathsB(4).length);

// =============================================================
// TRACED versions — watch the steps. `depth` controls indentation
// so you can SEE the calls stack down ("->") and resolve up ("<-").
// =============================================================

// ---- Traced COUNT (the recursion you wrote) ----
function climbTraced(n: number, depth = 0): number {
  const pad = "  ".repeat(depth);
  console.log(`${pad}-> climbStairs(${n})`); // entering this call

  if (n < 0) {
    console.log(`${pad}<- climbStairs(${n}) = 0  (dead end, off the staircase)`);
    return 0;
  }
  if (n === 0) {
    console.log(`${pad}<- climbStairs(0) = 1  (arrived! one way)`);
    return 1;
  }

  const a = climbTraced(n - 1, depth + 1); // ask the n-1 child
  const b = climbTraced(n - 2, depth + 1); // ask the n-2 child
  const total = a + b;
  console.log(`${pad}<- climbStairs(${n}) = ${a} + ${b} = ${total}`); // combine + return up
  return total;
}

// ---- Traced BACKTRACKING (Style B path builder) ----
function climbTracedPaths(n: number): number[][] {
  const results: number[][] = [];
  const current: number[] = [];

  function backtrack(remaining: number, depth: number): void {
    const pad = "  ".repeat(depth);
    console.log(`${pad}-> at step ${remaining}, path so far = [${current}]`);

    if (remaining < 0) {
      console.log(`${pad}   x overshot, abandon this branch`);
      return;
    }
    if (remaining === 0) {
      console.log(`${pad}   * reached 0 -> SAVE path [${current}]`);
      results.push([...current]); // copy!
      return;
    }
    for (const step of [1, 2]) {
      current.push(step);
      console.log(`${pad}   choose ${step}-step  (path now [${current}])`);
      backtrack(remaining - step, depth + 1);
      current.pop();
      console.log(`${pad}   un-choose ${step}-step (backtrack -> [${current}])`);
    }
  }

  backtrack(n, 0);
  return results;
}

console.log("\n================ TRACE: counting, n=4 ================");
// climbTraced(4);

console.log("\n================ TRACE: backtracking paths, n=3 ================");
const traced = climbTracedPaths(2);
console.log("Final paths:", JSON.stringify(traced));
