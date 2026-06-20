/*
 * INVERT BINARY TREE
 * Pattern: recursion / DFS on a tree (same skeleton as max depth, new job)
 *
 * Given the root of a binary tree, invert it (mirror it left-to-right) and return
 * the root. Every node's left and right children get swapped, all the way down.
 *
 * Examples (level-order; null = missing child):
 *   [4,2,7,1,3,6,9]   -> [4,7,2,9,6,3,1]
 *   [2,1,3]           -> [2,3,1]
 *   [1,2]             -> [1,null,2]     // node 1's only child flips sides
 *   [1]               -> [1]
 *   []                -> []             // empty tree stays empty
 *   [1,2,3,4,5,6,7]   -> [1,3,2,7,6,5,4]
 *
 * Tricky edge cases: empty tree (return null, don't crash), and a lopsided tree
 * where a node has only one child — that child still has to switch sides.
 *
 * Hint: same shape as maxDepth. Handle the base case, then your node only has ONE
 *       small job to do to its own two children — and you trust the recursion to
 *       take care of everything below. What's the one job, and do the recursive
 *       calls happen before or after you do it? (Either order can work — think it
 *       through.) Return the root when you're done.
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

// Version 1 with recurtion
// 4,2,7,1,3,6,9
// function invertTree(root: TreeNode | null): TreeNode | null {
//   if (root === null) return null;
//   const tempRoot: TreeNode | null = root.left;
//   root.left = root.right;
//   root.right = tempRoot === null ? null : tempRoot;

//   invertTree(root.left);
//   invertTree(root.right);

//   return root;
// }

// Version 2 with queue
// 4,2,7,1,3,6,9
function invertTree(root: TreeNode | null): TreeNode | null {
  const nodesQueue: [TreeNode | null] = [root];
  while (nodesQueue.length) {
    // now re_arrange the left and right
    const swapNode = nodesQueue.shift();
    if (swapNode) {
      // swap its children
      const tempRoot: TreeNode | null = swapNode.left;
      swapNode.left = swapNode.right;
      swapNode.right = tempRoot === null ? null : tempRoot;
      nodesQueue.push(swapNode.left);
      nodesQueue.push(swapNode.right);
    }
  }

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
  const got = treeToArray(invertTree(buildTree(input)));
  const ok = JSON.stringify(got) === JSON.stringify(expected);
  if (ok) passed++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  input=${JSON.stringify(input)}  got=${JSON.stringify(got)}  expected=${JSON.stringify(expected)}`,
  );
}
console.log(`\n${passed}/${cases.length} tests passed`);
