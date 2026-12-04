import "./styles.css";
import { findShortestPath } from "./knightTravails.js";
import knight from "./knight.svg"

let lightSquare = false;
let placingKnight = true;
let pickingSquare = false;
let calcEnabled = false;

let startingSquare;
let endingSquare;

const content = document.getElementById('content')
const sidebar = document.getElementById('sidebar')
const knightImg = document.createElement('img')
knightImg.src = knight

const title = document.createElement('div')
title.classList.add("title")
title.textContent = "Knight Moves"
const instructions = document.createElement('div')
instructions.classList.add("instructions")
instructions.textContent = "Click the knight's starting square."
const calculate = document.createElement('div')
calculate.classList.add('calculate')
calculate.textContent = "Calculate"
const movesList = document.createElement("div")
movesList.classList.add("moves-list")

sidebar.append(title, instructions)

for (let i = 7; i >= 0; i--) {
    lightSquare = !lightSquare
    for (let j = 0; j < 8; j++) {
        const square = document.createElement('div')
        square.id = `${j}, ${i}`
        if (lightSquare) {
            square.classList.add('light-square')
        } else {
            square.classList.add('dark-square')
        }
        lightSquare = !lightSquare
        content.append(square)
    }
}
/*
content.addEventListener('mouseover', (event) => {
    const square = event.target
    if (square == content) return
    sidebar.textContent = square.id
})
*/
content.addEventListener('click', (event) => {
    const square = event.target.closest('div')

    let raw = (square.id).split(",")

   

    if(placingKnight) {
        startingSquare = []
        for(let n of raw) {
            startingSquare.push(+n)
        }
        square.appendChild(knightImg);
        placingKnight = false
        pickingSquare = true;
    } else if(pickingSquare) {
        endingSquare = []
        for(let n of raw) {
            endingSquare.push(+n)
        }
        square.classList.add('target-square')
        pickingSquare = false
        sidebar.append(calculate)
        calcEnabled = true
    }
})

calculate.addEventListener('click', (event) => {
    if(!calcEnabled) return

    const moves = findShortestPath(startingSquare, endingSquare)
    console.log(moves)
    for(let move of moves) {
        console.log(move)
        const moveDiv = document.createElement("div")
        moveDiv.classList.add("move")
        moveDiv.textContent = move
        sidebar.append(moveDiv)
        
    }
})

