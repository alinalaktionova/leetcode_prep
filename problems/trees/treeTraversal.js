// Given a TreeNode defined with an additional parent pointer, 
// print all nodes of a given tree in any order using constant space. 
// You are not allowed to modify the tree structure itself.

const printAllNodes = (root) => {
    // keep track of  pointers
    let curr = root;
    let prev = null;

    while(curr !== null) {
        let next = null;

        if(prev === curr.parent) {
            // we came down from parent so we print the val
            console.log(curr.val);

            if(curr.left !== null) {
                next = curr.left;
            } else if(curr.right !== null) {
                next = curr.right;
            } else {
                // go back to parent
                next = curr.parent
            }
        } else if (prev === curr.left) {
            // we came up from left
            if(curr.right !== null) {
                next = curr.right;
            } else {
                next = curr.parent
            }
        } else if (prev === curr.right) {
            // we came up from right
            next = curr.parent
        }

        prev = curr;
        curr = next;
    }
}
/*
    Use two pointers (prev, curr).
    At each node, determine if we came from parent, left, or right.
    Based on that, decide whether to visit, go left, go right, or go up via parent.
    This simulates DFS in O(1) space.} val 
 */
function TreeNode(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.parent = null;
}

const A = new TreeNode('A');
const B = new TreeNode('B');
const C = new TreeNode('C');
const D = new TreeNode('D');
const E = new TreeNode('E');

A.left = B; A.right = C;
B.parent = A; C.parent = A;

B.left = D; B.right = E;
D.parent = B; E.parent = B;

printAllNodes(A);