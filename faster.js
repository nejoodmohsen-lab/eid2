const tasks = [
"اسرع شخص يجيب شباصة",
"اسرع شخص يصفق برجوله",
"اسرع شخص يشرب مويه",
"اسرع شخص يحضن الارض",
"اسرع شخص يلبس عباية",
"اسرع شخص يجيب شي لونه اصفر",
"اسرع شخص يجيب ميتين ريال",
"اسرع شخص يظفر شعر رتونه  "

];

let currentTask = 0;

const ready = document.getElementById("ready");
const countdown = document.getElementById("countdown");
const card = document.getElementById("card");
const task = document.getElementById("task");
const nextBtn = document.getElementById("nextBtn");

startGame();

function startGame(){

let time = 3;

countdown.innerText = time;

let timer = setInterval(function(){

time--;

if(time > 0){

countdown.innerText = time;

}else{

clearInterval(timer);

ready.style.display = "none";
countdown.style.display = "none";

showTask();

}

},1000);

}

function showTask(){

card.style.display = "block";
nextBtn.style.display = "inline-block";

task.innerText = tasks[currentTask];

}

nextBtn.onclick = function(){

currentTask++;

if(currentTask < tasks.length){

task.innerText = tasks[currentTask];

}else{

card.innerText = " the game is over";

nextBtn.style.display = "none";

}

}
const title = document.getElementById("title");
const startBtn = document.getElementById("startBtn");
const gameBox = document.querySelector(".game-box");

gameBox.style.display = "none";

startBtn.onclick = function(){

title.style.display = "none";
startBtn.style.display = "none";
gameBox.style.display = "block";

}

