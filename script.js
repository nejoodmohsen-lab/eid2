const playBtn = document.getElementById('playBtn');
const landing = document.getElementById('landing');
const games = document.getElementById('games');

playBtn.addEventListener('click', () => {
    landing.style.opacity = 1;
    const fadeOut = setInterval(() => {
        if (landing.style.opacity > 0) {
            landing.style.opacity -= 0.05;
        } else {
            clearInterval(fadeOut);
            landing.style.display = 'none';
            games.style.display = 'block';
            games.style.opacity = 0;
            const fadeIn = setInterval(() => {
                if (games.style.opacity < 1) {
                    games.style.opacity = parseFloat(games.style.opacity) + 0.05;
                } else {
                    clearInterval(fadeIn);
                }
            }, 20);
        }
    }, 20);
});
const startBtn = document.querySelector('#reaction-mimic .start-btn');
const mimicGame = document.getElementById('mimic-game');
const actionDisplay = document.getElementById('action-display');
const nextBtn = document.getElementById('next-btn');

// قائمة المقاطع: نوع الملف (img أو video) ومسار الملف
const actions = [
    { type: 'img', src: 'raise-hand.gif' },
    { type: 'img', src: 'finger-snap.gif' },
    { type: 'img', src: 'point-up.gif' },
    { type: 'img', src: 'point-down.gif' },
    { type: 'img', src: 'both-hands.gif' }
];

let currentAction = 0;

startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    mimicGame.style.display = 'block';
    currentAction = 0;
    showAction(currentAction);
});

nextBtn.addEventListener('click', () => {
    currentAction++;
    if (currentAction < actions.length) {
        showAction(currentAction);
    } else {
        actionDisplay.innerHTML = '<h2>انتهت اللعبة! 🎉</h2>';
        nextBtn.style.display = 'none';
    }
});

function showAction(index) {
    const action = actions[index];
    actionDisplay.innerHTML = ''; // مسح المحتوى السابق
    if (action.type === 'img') {
        const img = document.createElement('img');
        img.src = action.src;
        img.alt =' الحركة {index+1}';
        actionDisplay.appendChild(img);
    } else if (action.type === 'video') {
        const video = document.createElement('video');
        video.src = action.src;
        video.controls = false;
        video.autoplay = true;
        video.loop = false;
        video.width = 250;
        actionDisplay.appendChild(video);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.querySelector('#reaction-mimic .start-btn');
    const mimicGame = document.getElementById('mimic-game');
    const actionDisplay = document.getElementById('action-display');
    const nextBtn = document.getElementById('next-btn');

    const actions = [
        { type: 'img', src: 'raise-hand.gif' },
        { type: 'img', src: 'finger-snap.gif' },
        { type: 'img', src: 'point-up.gif' },
        { type: 'img', src: 'point-down.gif' },
        { type: 'img', src: 'both-hands.gif' }
    ];

    let currentAction = 0;

    startBtn.addEventListener('click', () => {
        startBtn.style.display = 'none';
        mimicGame.style.display = 'block';
        currentAction = 0;
        showAction(currentAction);
    });

    nextBtn.addEventListener('click', () => {
        currentAction++;
        if (currentAction < actions.length) {
            showAction(currentAction);
        } else {
            actionDisplay.innerHTML = '<h2>انتهت اللعبة! 🎉</h2>';
            nextBtn.style.display = 'none';
        }
    });

    function showAction(index) {
        const action = actions[index];
        actionDisplay.innerHTML = '';

        if (action.type === 'img') {
            const img = document.createElement('img');
            img.src = action.src;
            img.alt =' الحركة ${index + 1}';
            img.style.borderRadius = '12px';
            img.style.width = '250px';
            actionDisplay.appendChild(img);
        } else if (action.type === 'video') {
            const video = document.createElement('video');
            video.src = action.src;
            video.autoplay = true;
            video.controls = false;
            video.loop = false;
            video.width = 250;
            video.style.borderRadius = '12px';
            actionDisplay.appendChild(video);
        }
    }
});
