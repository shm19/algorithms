/*
 * MAXIMUM DEPTH OF BINARY TREE
 * Pattern: recursion / DFS on a tree (new pattern)
 *
 * Given the root of a binary tree, return its maximum depth: the number of nodes
 * along the longest path from the root down to the farthest leaf.
 *
 * A node has a value and up to two children: `left` and `right` (either can be null).
 * An empty tree (root === null) has depth 0.
 *
 * Examples (trees are written below in level-order; null = missing child):
 *   [3,9,20,null,null,15,7]  -> 3      // 3 -> 20 -> 15 (or 7)
 *   [1,null,2]               -> 2      // 1 -> 2 (right-only)
 *   []                       -> 0      // empty tree
 *   [1]                      -> 1      // single node
 *   [1,2,3,4,null,null,5,6]  -> 4      // 1 -> 2 -> 4 -> 6
 *   [1,2,null,3,null,4]      -> 4      // left-skewed chain
 *
 * Tricky edge cases: empty tree (0, not 1), and a lopsided tree where one side is
 * much deeper than the other — you want the MAX of the two sides, not one or a sum.
 *
 * Hint: think about depth in terms of the SUBTREES. If you already knew the depth
 *       of the left subtree and the depth of the right subtree, how would you get
 *       the depth of the whole tree? Trust the recursive call to hand you those two
 *       numbers — your job is just the base case + how to combine them.
 *
 * When done: state time + space complexity in a comment below.
 */

class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val: number, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxDepth(root: TreeNode | null): number {
  if (root === null) return 0;
  const left = maxDepth(root.left);
  const right = maxDepth(root.right);

  return 1 + Math.max(right, left);
}

// --- test harness (don't edit) ---
// Builds a tree from a level-order array where `null` means "no child".
function buildTree(arr: (number | null)[]): TreeNode | null {
  if (arr.length === 0 || arr[0] === null) return null;
  const root = new TreeNode(arr[0] as number);
  const queue: TreeNode[] = [root];
  let i = 1;
  while (queue.length > 0 && i < arr.length) {
    const node = queue.shift()!;
    if (i < arr.length) {
      const l = arr[i++];
      if (l !== null && l !== undefined) {
        node.left = new TreeNode(l);
        queue.push(node.left);
      }
    }
    if (i < arr.length) {
      const r = arr[i++];
      if (r !== null && r !== undefined) {
        node.right = new TreeNode(r);
        queue.push(node.right);
      }
    }
  }
  return root;
}

const cases: { input: (number | null)[]; expected: number }[] = [
  { input: [3, 9, 20, null, null, 15, 7], expected: 3 },
  { input: [1, null, 2], expected: 2 },
  { input: [], expected: 0 },
  { input: [1], expected: 1 },
  { input: [1, 2, 3, 4, null, null, 5, 6], expected: 4 },
  { input: [1, 2, null, 3, null, 4], expected: 4 },
];

let passed = 0;
for (const { input, expected } of cases) {
  const got = maxDepth(buildTree(input));
  const ok = got === expected;
  if (ok) passed++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  input=${JSON.stringify(input)}  got=${got}  expected=${expected}`,
  );
}
console.log(`\n${passed}/${cases.length} tests passed`);
