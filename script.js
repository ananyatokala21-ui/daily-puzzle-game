let puzzles = [
{q:"2,4,6,8, ?", a:10},
{q:"5,10,15, ?", a:20},
{q:"3,6,9, ?", a:12},
{q:"1,1,2,3,5, ?", a:8}
]

let currentPuzzle = 0
let score = 0
let time = 30

function loadPuzzle(){

document.getElementById("question").innerText = puzzles[currentPuzzle].q

}

function checkAnswer(){

let userAnswer = document.getElementById("answer").value

if(userAnswer == puzzles[currentPuzzle].a){

document.getElementById("result").innerText="Correct!"
score++
document.getElementById("score").innerText=score

}else{

document.getElementById("result").innerText="Wrong!"

}

}

function nextPuzzle(){

currentPuzzle++

if(currentPuzzle >= puzzles.length){

currentPuzzle=0

}

loadPuzzle()

document.getElementById("answer").value=""
document.getElementById("result").innerText=""

}

function startTimer(){

setInterval(function(){

time--

document.getElementById("timer").innerText=time

if(time<=0){

alert("Time Up!")

location.reload()

}

},1000)

}

loadPuzzle()
startTimer()