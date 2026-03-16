// الأسئلة
const questions = [
    "كم عدد اصابع اذنك؟",
    "ايش اسم امك؟",
    "انت انسان؟",
    "ايش لابسه؟",
    "كم الساعه؟",
    "من وين جيت؟",
    "هات رقم من1-10",
    "هات اسم ولد بحرف ص",
    "مريم بنت عمران ابش اسم ابوها؟",
    "ايش لون البرتقال؟"  
];

let currentQuestion = 0;

// العناصر
const questionEl = document.getElementById("question");
const nextBtn = document.getElementById("nextBtn");
const endGame = document.getElementById("endGame");
const gameBox = document.querySelector(".game-box");

// عرض السؤال الحالي
function showQuestion(){
    questionEl.innerText = questions[currentQuestion];
}

// عند الضغط على زر "التالي"
nextBtn.onclick = function(){
    currentQuestion++;
    if(currentQuestion < questions.length){
        showQuestion();
    } else {
        // انتهت اللعبة: أخفي الأسئلة وأظهر شاشة النهاية
        gameBox.style.display = "none";
        endGame.style.display = "flex";
    }
}

// إعادة اللعب
function playAgain(){
    currentQuestion = 0;
    gameBox.style.display = "block";
    endGame.style.display = "none";
    showQuestion();
}

// العودة للألعاب
function goToGames(){
    window.location.href = "index.html#games"; // قسم البطاقات
}

// عرض السؤال الأول
showQuestion();