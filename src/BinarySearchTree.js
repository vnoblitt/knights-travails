class Node {
    constructor(data, left, right) {
        this.data = data;
        this.left = left;
        this.right = right;
    }
}

class Tree {
    constructor(arr) {
        this.arr = arr;
        this.root = this.buildTree(arr)
    }

    buildTree(arr) {
        if (arr.length === 1) {
            const leaf = new Node(arr[0], null, null);
            return leaf
        } else if (arr.length < 1) {
            return null
        }

        const mid = Math.floor(arr.length / 2)

        const left = this.buildTree(arr.slice(0, mid))
        const right = this.buildTree(arr.slice(mid + 1))

        const root = new Node(arr[mid], left, right);
        return root;
    }

    includes(value) {
        return this.searchTree(this.root, value)
    }

    samePosition(a, b) {
        return a[0] === b[0] && a[1] === b[1]
    }

    searchTree(node, value) {

        if (node === null) return false;
        else if (this.samePosition(node.data, value)) return true;
        else if (node.data < value) return this.searchTree(node.right, value);
        else if (node.data > value) return this.searchTree(node.left, value)
    }

    insert(value) {
        if (this.includes(value)) return;
        else {
            if (this.root === null) {
                this.root = new Node(value, null, null);
                return;
            }
            this.insertNode(this.root, value)
        }
    }

    insertNode(node, value) {
        if (node.data < value) {
            if (node.right === null) {
                node.right = new Node(value, null, null);
                return;
            }
            this.insertNode(node.right, value)
        } else {
            if (node.left === null) {
                node.left = new Node(value, null, null);
                return;
            }
            this.insertNode(node.left, value)
        }
    }

    deleteItem(value) {
        // first dealing with the value not existing
        if (!this.includes(value)) {
            return `value does not exist in tree`
        } else {
            return this.deleteItemRecursively(this.root, value, null)
        }
    }

    deleteItemRecursively(node, value, parent) {
        if (node.data === value) {
            // code to rebuild the tree
            if (node.left === null && node.right === null) {
                // if it has no children
                if (parent === null) {
                    // if it's the root and doesn't have children
                    this.root = null;
                } else {
                    if (parent.left === node) {
                        parent.left = null;
                    } else {
                        parent.right = null;
                    }
                }
            } else {
                // if it DOES have children
                if (node.left !== null && node.right !== null) {
                    // if it has both children
                    let end = node.left
                    while (end.right !== null) {
                        end = end.right; // steps to the right end of the left chain
                    }
                    end.right = node.right; // puts the right node on the end of the left chain
                    if (parent === null) {
                        this.root = node.left
                    } else if (parent.left === node) {
                        parent.left = node.left
                    } else {
                        parent.right = node.left
                    }
                } else if (node.left !== null) {
                    // if it only has a left child
                    if (parent === null) {
                        this.root = node.left
                    } else if (parent.left === node) {
                        parent.left = node.left
                    } else {
                        parent.right = node.left
                    }
                } else {
                    // if it only has a right child
                    if (parent === null) {
                        this.root = node.right
                    } else if (parent.right === node) {
                        parent.right = node.right
                    } else {
                        parent.left = node.right
                    }
                }
            }
            return `deleting ${node.data}`
        } else {
            if (node.data < value) {
                return this.deleteItemRecursively(node.right, value, node)
            } else {
                return this.deleteItemRecursively(node.left, value, node)
            }
        }
    }

    levelOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("Must be a callback function")
        }

        let node = this.root;
        let toVisit = []
        if (node === null) return;
        else toVisit.push(node)

        while (toVisit.length > 0) {
            const curr = toVisit.shift()
            callback(curr.data);
            if (curr.left !== null) toVisit.push(curr.left);
            if (curr.right !== null) toVisit.push(curr.right);
        }
    }

    levelOrderForEachRecursive(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("Must be a callback function")
        }

        let node = this.root;
        let toVisit = []
        if (node === null) return;
        else toVisit.push(node);
        this.levelOrderHelper(toVisit, callback);
    }

    levelOrderHelper(arr, callback) {
        let toVisit = []
        for (let node of arr) {
            if (node.left !== null) toVisit.push(node.left);
            if (node.right !== null) toVisit.push(node.right);
            callback(node.data);
        }
        if (toVisit.length === 0) return;
        else this.levelOrderHelper(toVisit, callback);
    }

    inOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("Must be a callback function")
        }

        let node = this.root;
        this.inOrderHelper(node, callback)

    }

    inOrderHelper(node, callback) {
        if (node === null) return;
        else {
            this.inOrderHelper(node.left, callback)
            callback(node.data)
            this.inOrderHelper(node.right, callback)
        }
    }

    preOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("Must be a callback function")
        }

        let node = this.root
        this.preOrderHelper(node, callback)
    }

    preOrderHelper(node, callback) {
        if (node === null) return;
        else {
            callback(node.data);
            this.preOrderHelper(node.left, callback)
            this.preOrderHelper(node.right, callback)
        }
    }

    postOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("Must be a callback function")
        }

        let node = this.root;
        this.postOrderHelper(node, callback)
    }

    postOrderHelper(node, callback) {
        if (node === null) return;
        else {
            this.postOrderHelper(node.left, callback)
            this.postOrderHelper(node.right, callback)
            callback(node.data)
        }
    }

    height(value) {
        if (!this.includes(value)) return undefined

        else {
            let node = this.root;
            while (node.data !== value) {
                node = node.data < value ? node.right : node.left;
            }
            let height = 0;
            return this.heightHelper(node, height)
        }
    }

    heightHelper(node, height) {
        if (node === null) return height - 1;

        else {
            let left = this.heightHelper(node.left, height + 1)
            let right = this.heightHelper(node.right, height + 1)
            return left > right ? left : right
        }
    }

    depth(value) {
        if(!this.includes(value)) return undefined
        let depth = 0;
        let node = this.root;
        while(node.data !== value) {
            node = node.data < value ? node.right : node.left
            depth += 1;
        }
        return depth;
    }

    isBalanced() {
        let node = this.root;

        return this.isBalancedHelper(node, 0)
    }

    isBalancedHelper(node) {
        if(node === null) return true

        const leftBranchBalanced = this.isBalancedHelper(node.left)
        const rightBranchBalanced = this.isBalancedHelper(node.right)

        if(!leftBranchBalanced || !rightBranchBalanced) return false

        let left = this.heightHelper(node.left, 0)
        let right = this.heightHelper(node.right, 0)

        if(Math.abs(left - right) > 1) return false
        else return true
    }

    rebalance() {
        let arr = []
        this.inOrderForEach(value =>  arr.push(value))
        this.root = this.buildTree(arr)
    }
}

function createRandomArray() {
    let arr = []
    for(let i = 0; i < 100; i++) {
        arr.push(Math.floor(Math.random() * 100) + 1);
    }
    return arr
}

function removeDuplicates(arr) {
    let newArr = []
    for (let item of arr) {
        if (item === newArr.at(-1)) {
            continue;
        } else {
            newArr.push(item);
        }
    }
    return newArr;
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null || node === undefined) {
        return;
    }

    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

export { Tree }

/*
let testArr = createRandomArray();
console.log(testArr)
testArr = mergeSort(testArr)
testArr = removeDuplicates(testArr)
console.log(testArr)

let tree = new Tree(testArr)
prettyPrint(tree.root)
console.log(tree.isBalanced())*/