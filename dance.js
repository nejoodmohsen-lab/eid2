const videos = [
"videos/dance1 .mp4",
"videos/dance3 .mp4",
"videos/dance4.mp4",
"videos/dance5.mp4",
"videos/dance6.mp4",
"videos/re1.mp4",
"videos/re2.mp4"
];

let currentVideo = 0;

const videoPlayer = document.getElementById("danceVideo");
const countdown = document.getElementById("countdown");
const nextBtn = document.getElementById("nextBtn");

videoPlayer.src = videos[currentVideo];

startCountdown();

function startCountdown(){

let time = 3;

countdown.innerText = time;

let timer = setInterval(function(){

time--;

if(time > 0){

countdown.innerText = time;

}else{

clearInterval(timer);

countdown.innerText = "";

videoPlayer.play();

}

},1000);

}

nextBtn.onclick = function(){

currentVideo++;

if(currentVideo < videos.length){

videoPlayer.src = videos[currentVideo];

startCountdown();

}else{

document.getElementById("finish").innerText = "the game us over ";

videoPlayer.style.display = "none";

}

}
