const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let words = [
  "Happy","Sad","Kind","Mean","Brave","Shy","Friendly","Serious","Funny","Lazy",
  "Hardworking","Generous","Selfish","Polite","Rude","Calm","Angry","Cheerful","Quiet","Loud",
  "Honest","Dishonest","Strong","Weak","Confident","Helpful","Curious","Patient"
];

let synonyms = {
  "Happy": ["Glad"],
  "Sad": ["Unhappy"],
  "Kind": ["Nice"],
  "Mean": ["Cruel"],
  "Brave": ["Bold"],
  "Shy": ["Timid"],
  "Friendly": ["Nice"],
  "Serious": ["Stern"],
  "Funny": ["Humorous"],
  "Lazy": ["Idle"],
  "Hardworking": ["Diligent"],
  "Generous": ["Giving"],
  "Selfish": ["Greedy"],
  "Polite": ["Respectful"],
  "Rude": ["Impolite"],
  "Calm": ["Peaceful"],
  "Angry": ["Mad"],
  "Cheerful": ["Joyful"],
  "Quiet": ["Silent"],
  "Loud": ["Noisy"],
  "Honest": ["Truthful"],
  "Dishonest": ["Untruthful"],
  "Strong": ["Powerful"],
  "Weak": ["Fragile"],
  "Confident": ["Sure"],
  "Helpful": ["Supportive"],
  "Curious": ["Inquisitive"],
  "Patient": ["Tolerant"]
};

let fallingWords = [];
let score = 0;
let level = 1;
let targetWord = "Happy"; // başlangıç hedefi

function spawnWord(){
  // aynı anda 3 kelime spawn et
  for(let i=0; i<3; i++){
    let word;
    if(Math.random() < 0.2){
      word = synonyms[targetWord][0];
    } else {
      do {
        word = words[Math.floor(Math.random()*words.length)];
      } while(word === targetWord);
    }
    fallingWords.push({text:word, x:Math.random()*700, y:0, speed:2+level});
  }
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#0ea5e9";
  ctx.font="40px Arial"; // büyük font
  fallingWords.forEach(w=>{
    ctx.fillText(w.text,w.x,w.y);
    w.y += w.speed;
  });
}

function update(){
  draw();
  fallingWords.forEach((w,i)=>{
    if(w.y>500){
      fallingWords.splice(i,1);
    }
  });
}

function gameLoop(){
  update();
  requestAnimationFrame(gameLoop);
}

canvas.addEventListener("click", e=>{
  const clickX = e.offsetX;
  const clickY = e.offsetY;
  fallingWords.forEach((w,i)=>{
    // kelimenin genişliğini ölçelim
    const textWidth = ctx.measureText(w.text).width;
    const textHeight = 40; // font boyutu kadar yükseklik
    if(clickX>w.x && clickX<w.x+textWidth && clickY>w.y-textHeight && clickY<w.y){
      if(synonyms[targetWord].includes(w.text)){
        score+=10;
        alert(`Correct! 🎉 ${w.text} is a synonym of ${targetWord} +10 points`);
        level++;
        targetWord = words[Math.floor(Math.random()*words.length)];
        document.getElementById("level").textContent=`Level: ${level}`;
        document.getElementById("target").textContent=`Target: ${targetWord}`;
      } else {
        score-=5;
        alert(`Wrong! ❌ ${w.text} is not a synonym of ${targetWord} -5 points`);
      }
      document.getElementById("score").textContent=`Score: ${score}`;
      fallingWords.splice(i,1);
    }
  });
});

setInterval(spawnWord,1500);
gameLoop();