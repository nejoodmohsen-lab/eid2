let prizes = [
"💰 50 نقطة!",
"🍬 حلوى",
"🎁 هدية كبيرة!",
"😂 مقلب",
"🎉 20 نقطة"
];

function spinWheel(){
let random = Math.floor(Math.random()*prizes.length);
document.getElementById("result").innerText = prizes[random];
}