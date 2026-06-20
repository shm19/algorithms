/*
 * INVERT BINARY TREE — ITERATIVE (BFS with a queue)
 * Pattern: BFS / level traversal with an explicit queue (recursion -> iteration)
 *
 * Same problem as invert_binary_tree.ts, but NO recursion. Use a queue to walk the
 * tree and swap each node's two children as you visit it. This is the iterative
 * twin of the recursive version: the queue replaces the hidden call stack.
 *
 * Examples (level-order; null = missing child):
 *   [4,2,7,1,3,6,9]   -> [4,7,2,9,6,3,1]
 *   [2,1,3]           -> [2,3,1]
 *   [1,2]             -> [1,null,2]
 *   [1]               -> [1]
 *   []                -> []
 *   [1,2,3,4,5,6,7]   -> [1,3,2,7,6,5,4]
 *
 * The shape (you fill it in):
 *   1. Handle the empty tree.
 *   2. Put the root in a queue (a plain array).
 *   3. While the queue is not empty:
 *        - take a node off the front
 *        - swap ITS two children
 *        - enqueue whichever children exist (so you visit them later)
 *   4. Return root at the end.
 *
 * Watch out: you don't recurse here, so the swap at each node is the ONLY place the
 * work happens — make sure every node that exists actually gets enqueued and visited.
 *
 * When done: state time + space complexity in a comment. (Compare the SPACE to the
 * recursive version — is it the same, and why?)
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

function invertTreeBFS(root: TreeNode | null): TreeNode | null {
  // TODO
  return root;
}

// --- test harness (don't edit) ---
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

function treeToArray(root: TreeNode | null): (number | null)[] {
  if (root === null) return [];
  const res: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [root];
  while (queue.length > 0) {
    const node = queue.shift()!;
    if (node === null) {
      res.push(null);
      continue;
    }
    res.push(node.val);
    queue.push(node.left);
    queue.push(node.right);
  }
  while (res.length > 0 && res[res.length - 1] === null) res.pop();
  return res;
}

const cases: { input: (number | null)[]; expected: (number | null)[] }[] = [
  { input: [4, 2, 7, 1, 3, 6, 9], expected: [4, 7, 2, 9, 6, 3, 1] },
  { input: [2, 1, 3], expected: [2, 3, 1] },
  { input: [1, 2], expected: [1, null, 2] },
  { input: [1], expected: [1] },
  { input: [], expected: [] },
  { input: [1, 2, 3, 4, 5, 6, 7], expected: [1, 3, 2, 7, 6, 5, 4] },
];

let passed = 0;
for (const { input, expected } of cases) {
  const got = treeToArray(invertTreeBFS(buildTree(input)));
  const ok = JSON.stringify(got) === JSON.stringify(expected);
  if (ok) passed++;
  console.log(`${ok ? "PASS" : "FAIL"}  input=${JSON.stringify(input)}  got=${JSON.stringify(got)}  expected=${JSON.stringify(expected)}`);
}
console.log(`\n${passed}/${cases.length} tests passed`);
