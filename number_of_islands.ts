/*
 * NUMBER OF ISLANDS   (medium)
 * Pattern: ??? — you figure it out. Don't ask me to name it up front.
 *
 * You're given a 2D grid of 0s and 1s. A `1` is land, a `0` is water.
 * An "island" is a group of 1s connected HORIZONTALLY or VERTICALLY (not diagonally).
 * Count how many distinct islands there are. The grid's edges are all surrounded by water.
 *
 * Examples:
 *   [[1,1,0,0,0],
 *    [1,1,0,0,0],
 *    [0,0,1,0,0],
 *    [0,0,0,1,1]]        -> 3
 *
 *   [[1,1,1,1,0],
 *    [1,1,0,1,0],
 *    [1,1,0,0,0],
 *    [0,0,0,0,0]]        -> 1   (all connected through the corners orthogonally)
 *
 *   [[1,0,1,0,1]]        -> 3   (single row, separated by water)
 *
 *   [[1,0],
 *    [0,1]]              -> 2   (diagonal does NOT connect)
 *
 *   [[0,0],[0,0]]        -> 0
 *   [[1]]                -> 1
 *   []                   -> 0
 *
 * Tricky edge cases: diagonal cells are NOT the same island; a single cell counts;
 * the empty grid is 0; don't run off the edges of the grid.
 *
 * >>> STOP: before coding, tell me your approach in plain English — how you'd find
 *     and count the islands, and what data structure you'd reach for. We'll talk it
 *     through first, THEN you code. (Hint about the hint: think about what you did
 *     today, just on a different kind of structure.)
 *
 * When done: state time + space complexity in a comment.
 */

function numIslands(grid: number[][]): number {
  let uniqueIslands = 0;
  const nextPositionsToCheck: number[][] = [];

  function growNextPosition(i: number, j: number) {
    if (i > 0) {
      nextPositionsToCheck.push([i - 1, j]);
    }
    if (i + 1 < grid.length) {
      nextPositionsToCheck.push([i + 1, j]);
    }

    if (j > 0) {
      nextPositionsToCheck.push([i, j - 1]);
    }
    if (j + 1 < grid[0].length) {
      nextPositionsToCheck.push([i, j + 1]);
    }
  }

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      if (grid[i][j] === 1) {
        grid[i][j] = 0;
        growNextPosition(i, j);
        uniqueIslands++;
      }
      while (nextPositionsToCheck.length > 0) {
        const nextposition = nextPositionsToCheck.pop();
        if (nextposition) {
          let r = nextposition[0];
          let c = nextposition[1];
          if (grid[r][c] === 1) {
            grid[r][c] = 0;
            growNextPosition(r, c);
          }
        }
      }
    }
  }

  return uniqueIslands;
}

// --- test harness (don't edit) ---
const cases: { input: number[][]; expected: number }[] = [
  {
    input: [
      [1, 1, 0, 0, 0],
      [1, 1, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 1, 1],
    ],
    expected: 3,
  },
  {
    input: [
      [1, 1, 1, 1, 0],
      [1, 1, 0, 1, 0],
      [1, 1, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ],
    expected: 1,
  },
  { input: [[1, 0, 1, 0, 1]], expected: 3 },
  {
    input: [
      [1, 0],
      [0, 1],
    ],
    expected: 2,
  },
  {
    input: [
      [0, 0],
      [0, 0],
    ],
    expected: 0,
  },
  { input: [[1]], expected: 1 },
  { input: [], expected: 0 },
];

let passed = 0;
for (const { input, expected } of cases) {
  const copy = input.map((row) => [...row]); // fresh grid in case you mutate it
  const got = numIslands(copy);
  const ok = got === expected;
  if (ok) passed++;
  console.log(`${ok ? "PASS" : "FAIL"}  expected=${expected}  got=${got}`);
}
console.log(`\n${passed}/${cases.length} tests passed`);
