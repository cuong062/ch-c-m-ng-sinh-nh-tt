// Create confetti animation
function createConfetti(){
  const colors = ['#ff6b6b','#4ecdc4','#45b7d1','#f9ca24','#e91e63'];
  for(let i = 0; i < 100; i++){
    setTimeout(()=>{
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      document.body.appendChild(confetti);
      setTimeout(()=>confetti.remove(),3000);
    }, i * 20);
  }
}


// Create floating hearts
function createHearts(){
  const heartTypes = ['❤️','💕','💖','💗'];
  for(let i = 0; i < 20; i++){
    setTimeout(()=>{
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];
      heart.style.left = Math.random() * 100 + "vw";
      document.body.appendChild(heart);
      setTimeout(()=>heart.remove(),6000);
    }, i * 200);
  }
}

// Create balloons effect
function createBalloons(){
  const balloonColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#e91e63', '#ffd700', '#ff69b4', '#87ceeb'];
  for(let i = 0; i < 15; i++){
    setTimeout(()=>{
      const balloon = document.createElement("div");
      balloon.className = "balloon";
      balloon.style.left = Math.random() * 100 + "vw";
      balloon.style.backgroundColor = balloonColors[Math.floor(Math.random() * balloonColors.length)];
      balloon.style.animationDelay = i * 0.3 + "s";
      balloon.style.animationDuration = (7 + Math.random() * 3) + "s";
      document.body.appendChild(balloon);
      setTimeout(()=>balloon.remove(), 11000);
    }, i * 100);
  }
}


// Create fireworks effect
function createFireworks(){
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#e91e63', '#ffd700', '#ff1493'];
  for(let i = 0; i < 10; i++){
    setTimeout(()=>{
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight / 2;
      for(let j = 0; j < 20; j++){
        const fire = document.createElement("div");
        fire.className = "firework";
        fire.style.left = x + "px";
        fire.style.top = y + "px";
        fire.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        const angle = (Math.PI * 2 * j) / 20;
        const velocity = 80;
        fire.style.setProperty("--x", Math.cos(angle) * velocity + "px");
        fire.style.setProperty("--y", Math.sin(angle) * velocity + "px");
        document.body.appendChild(fire);
        setTimeout(()=>fire.remove(),1000);
      }
    }, i * 300);
  }
}


// Show surprise message and effects
function showSurprise(){
  alert("🎉 Anh yêu em rất nhiều!\n\nChúc em sinh nhật thật vui vẻ!");
  createConfetti();
  createHearts();
  createBalloons();
  createFireworks();
}



// Music toggle control
let isPlaying = false;
function toggleMusic(){
  const music = document.getElementById("bgMusic");
  const btn = document.getElementById("musicBtn");
  if(isPlaying){
    music.pause();
    btn.innerHTML = "🎵";
    isPlaying = false;
  }
  else{
    music.play();
    btn.innerHTML = "⏸️";
    isPlaying = true;
  }
}

// Initialize effects on page load
window.addEventListener("load", ()=>{
  createBalloons();
  createConfetti();
  createHearts();
});