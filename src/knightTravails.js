/*
Vertices and edges
The vertices in this graph are each of the possible positions on the chessboard,
represented by a pair of coordinates like [x, y], where x and y are between 0
and 7. The edges are the valid knight moves between vertices. For example, from
[0,0], a knight can move to [2,1], [1,2], and so on. Each of these moves
represents a connection between the vertex [0,0] and the other reachable 
vertices.

Graph representation
While solving this problem, you do not need to explicitly create a graph object 
with vertices and edges. Instead, you can think of the graph as implicit. The 
knight starts on a specific vertex, and the algorithm will dynamically explore all
possible moves (edges) to other vertices (positions on the board) as it traverses 
the board.
*/
import { Tree } from "./BinarySearchTree.js"
import { mergeSort } from "./merge.js"

function possibleMoves(position) {
    let moves = []
    
    const ult = upLeftTall(position)
    if(ult) moves.push(ult)

    const uls = upLeftShort(position)
    if(uls) moves.push(uls)
    
    const urt = upRightTall(position)
    if(urt) moves.push(urt)

    const urs = upRightShort(position)
    if(urs) moves.push(urs)

    const dlt = downLeftTall(position)
    if(dlt) moves.push(dlt)

    const dls = downLeftShort(position)
    if(dls) moves.push(dls)

    const drt = downRightTall(position)
    if(drt) moves.push(drt)

    const drs = downRightShort(position)
    if(drs) moves.push(drs)

    return moves
}

function upLeftTall(position) {
    const newPosition = [position[0]-1, position[1]+2]
    if ((newPosition[0] >= 0 && newPosition[0] <= 7) && (newPosition[1] >= 0 && newPosition[1] <= 7)) return newPosition
    else return false
}

function upLeftShort(position) {
    const newPosition = [position[0]-2, position[1]+1]
    if ((newPosition[0] >= 0 && newPosition[0] <= 7) && (newPosition[1] >= 0 && newPosition[1] <= 7)) return newPosition
    else return false
}

function upRightTall(position) {
    const newPosition = [position[0]+1, position[1]+2]
    if ((newPosition[0] >= 0 && newPosition[0] <= 7) && (newPosition[1] >= 0 && newPosition[1] <= 7)) return newPosition
    else return false
}

function upRightShort(position) {
    const newPosition =[position[0]+2, position[1]+1]
    if((newPosition[0] >= 0 && newPosition[0] <= 7) && (newPosition[1] >= 0 && newPosition[1] <= 7)) return newPosition
    else return false
}

function downLeftTall(position) {
    const newPosition = [position[0]-1, position[1]-2]
    if ((newPosition[0] >= 0 && newPosition[0] <= 7) && (newPosition[1] >= 0 && newPosition[1] <= 7)) return newPosition
    else return false
}

function downLeftShort(position) {
    const newPosition =[position[0]-2, position[1]-1]
    if((newPosition[0] >= 0 && newPosition[0] <= 7) && (newPosition[1] >= 0 && newPosition[1] <= 7)) return newPosition
    else return false
}

function downRightTall(position) {
    const newPosition = [position[0]+1, position[1]-2]
    if ((newPosition[0] >= 0 && newPosition[0] <= 7) && (newPosition[1] >= 0 && newPosition[1] <= 7)) return newPosition
    else return false
}

function downRightShort(position) {
    const newPosition =[position[0]+2, position[1]-1]
    if((newPosition[0] >= 0 && newPosition[0] <= 7) && (newPosition[1] >= 0 && newPosition[1] <= 7)) return newPosition
    else return false
}

function isPossible(position, target) {
    const moves = mergeSort(possibleMoves(position))
    const tree = new Tree(moves)
    if(tree.includes(target)) return true
    else return false
}

function findShortestPath(position, target) {
    const rootNode = {move: position, path: []}
    let queue = [rootNode]
    let visited = []
    let moves
    while(queue.length > 0) {
        if(isPossible(queue[0].move, target)) {
            queue[0].path.push(queue[0].move)
            queue[0].path.push(target)
            return queue[0].path
        } else { 
            visited.push(queue.shift())
            moves = possibleMoves(visited.at(-1).move)
            for(let move of moves) {
                if(visited.some(mv => mv.move[0] === move[0] && mv.move[1] === move[1])) continue
                const node = {move, path: [...visited.at(-1).path, visited.at(-1).move]}
                queue.push(node)
            }
        }
    }    
}


const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null || node === undefined) {
        return;
    }

    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

const pos = [3,3]
const target = [4,3]

const path = findShortestPath(pos, target)
console.log(`You made it in ${path.length-1} moves! Here's your path: `)
for(let move of path) {
    console.log(move)
}

//console.log(upLeftTall(pos)) // 2, 5
//console.log(upLeftShort(pos)) // 1, 4
//console.log(upRightTall(pos)) // 4, 5
//console.log(upRightShort(pos)) // 5, 4
//console.log(downLeftTall(pos)) // 2, 1
//console.log(downLeftShort(pos)) // 1, 2
//console.log(downRightTall(pos)) // 4, 1
//console.log(downRightShort(pos)) // 5,2 

/*
console.log(moves.some(
    arr => arr.length === target.length && arr.every((val, i) => val === target[i])
))
*/

export { findShortestPath }