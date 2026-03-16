const recipes = [
    {
        ingredients: [
            {name: "رز", img:"rec/rice.PNG"},
            {name: "دجاج", img:"rec/chickens.PNG"},
            {name: "بهارات", img:"rec/spices.PNG"},
            {name: "بصل", img:"rec/onion.PNG"},
            {name: "جزر", img:"rec/carrot.PNG"}
        ],
        name: " كبسة دجاج",
        img: "rec/kabsa.PNG"
    },
    {
        ingredients: [
            {name: "رز", img:"rec/rice.PNG"},
            {name: "خيار", img:"rec/cucumber.PNG"},
            {name: "لبن", img:"rec/yogurt.PNG"},
            {name: "نعناع", img:"rec/mint.PNG"},
            {name: "لحم", img:"rec/meat.PNG"}
        ],
        name:"مندي لحم",
        img: "rec/mindi.PNG"
    },
    {
        ingredients: [
            {name: "سميد", img:"rec/semoline.PNG"},
            {name: "سكر", img:"rec/sugar.PNG"},
            {name: "زبدة", img:"rec/butter.PNG"},
            {name: "قطر", img:"rec/drop.PNG"}
        ],
        name: "بسبوسة",
        img: "rec/basbousa.PNG"
    },
     {
        ingredients: [
            {name: "دقيق", img:"rec/flour.PNG"},
            {name: "سكر", img:"rec/sugar.PNG"},
            {name: "بيض", img:"rec/egg.PNG"},
            {name: "حليب", img:"rec/milk.PNG"}
        ],
        name: "بان كيك",
        img: "rec/pancakes.PNG"
    },
     {
        ingredients: [
            {name: "عجينة", img:"rec/dough.PNG"},
            {name: "صلصة طماطم", img:"rec/tomatosauce.PNG"},
            {name: "زيتون", img:"rec/olive.PNG"},
            {name: "جبن", img:"rec/cheese.PNG"}
        ],
        name: "بيتزا",
        img: "rec/pizza.PNG"
    },
     {
        ingredients: [
            {name: "رز", img:"rec/rice.PNG"},
            {name: "بطابس", img:"rec/potatoes.PNG"},
            {name: "باذنجان", img:"rec/eggplant.PNG"},
             {name: "صلصة طماطم", img:"rec/tomatosauce.PNG"},
            {name: "دجاج", img:"rec/chickens.PNG"}
        ],
        name: "مقلوبة",
        img: "rec/maqlubuh.PNG"
    }
];
// رقم الطبخة الحالية
let current = 0;

// العناصر في الصفحة
const ingredientsEl = document.getElementById("ingredients");
const answerEl = document.getElementById("answer");
const recipeImg = document.getElementById("recipeImg");
const answerSection = document.getElementById("answerSection");
const showAnswerBtn = document.getElementById("showAnswerBtn");
const nextBtn = document.getElementById("nextBtn");

// عرض المكونات
function showIngredients(){

const recipe = recipes[current];

ingredientsEl.innerHTML = "";

recipe.ingredients.forEach(function(item){

const box = document.createElement("div");
box.className = "ingredient-item";

const img = document.createElement("img");
img.src = item.img;

const name = document.createElement("span");
name.innerText = item.name;

box.appendChild(img);
box.appendChild(name);

ingredientsEl.appendChild(box);

});

answerSection.style.display = "none";
showAnswerBtn.style.display = "inline-block";
nextBtn.style.display = "none";

}

// زر اظهار الإجابة
showAnswerBtn.onclick = function(){

const recipe = recipes[current];

answerEl.innerText = recipe.name;
recipeImg.src = recipe.img;

answerSection.style.display = "block";

showAnswerBtn.style.display = "none";
nextBtn.style.display = "inline-block";

}

// زر التالي
nextBtn.onclick = function(){

current++;

if(current < recipes.length){

showIngredients();

}else{

document.body.innerHTML = "<h1> انتهت اللعبة</h1>";

}

}



// بداية اللعبة
showIngredients();