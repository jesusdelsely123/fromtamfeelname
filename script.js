// ===========================
// FROMTAMFEEL CYBER UI
// ===========================

const music = document.getElementById("music");

music.volume = 0.1;

const btn = document.getElementById("musicButton");

let playing = false;

btn.addEventListener("click", () => {

    if (!playing) {

        music.play();

        playing = true;

        btn.innerHTML =
        '<i class="fa-solid fa-pause"></i> PAUSE MUSIC';

    } else {

        music.pause();

        playing = false;

        btn.innerHTML =
        '<i class="fa-solid fa-play"></i> PLAY MUSIC';

    }

});



// ===========================
// Hover Glow
// ===========================

const players = document.querySelectorAll(".player");

players.forEach((player)=>{

player.addEventListener("mouseenter",()=>{

player.style.boxShadow =
"0 0 35pxrgb(85, 85, 85)";

});

player.addEventListener("mouseleave",()=>{

player.style.boxShadow =
"0 0 15px rgba(44, 44, 44, 0.25)";

});

});



// ===========================
// Mouse Glow
// ===========================





// ===========================
// Floating Effect
// ===========================

const logo=document.querySelector(".logo");

let t=0;

setInterval(()=>{

t+=0.02;

logo.style.transform=
`translateY(${Math.sin(t)*8}px)`;

},16);



// ===========================
// Player Pulse
// ===========================

setInterval(()=>{

players.forEach((p,index)=>{

setTimeout(()=>{

p.style.boxShadow=
"0 0 25pxrgb(66, 66, 66)";

setTimeout(()=>{

p.style.boxShadow=
"0 0 5px rgba(37, 37, 37, 0.57)";

},250);

},index*80);

});

},5000);



// ===========================
// Random Flicker
// ===========================

setInterval(()=>{

const random=Math.floor(Math.random()*players.length);

players[random].style.opacity=".7";

setTimeout(()=>{

players[random].style.opacity="1";

},120);

},2000);



// ===========================
// Clock
// ===========================

const clock=document.createElement("div");

clock.style.position="absolute";
clock.style.top="25px";
clock.style.right="40px";
clock.style.fontFamily="Orbitron";
clock.style.fontSize="20px";
clock.style.color="#00d9ff";
clock.style.textShadow="0 0 10px rgb(75, 75, 75)";

document.body.appendChild(clock);

function updateClock(){

const d=new Date();

clock.innerHTML=d.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();



// ===========================
// Console
// ===========================

console.log("%cFROMTAMFEEL",
"color:#00d9ff;font-size:40px;font-weight:bold;");

console.log("Official Loading Screen");

console.log("Made with ❤️");

const volume = document.getElementById("volume");

volume.addEventListener("input", () => {

    music.volume = volume.value;

});

// =========================
// Floating Particles
// =========================

const canvas = document.getElementById("particlesCanvas");
const ctx = canvas.getContext("2d");

function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

const particles = [];

for(let i=0;i<120;i++){

    particles.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,

        r:Math.random()*2+1,

        speed:Math.random()*0.35+0.15,

        alpha:Math.random()*0.6+0.2

    });

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        ctx.beginPath();

        ctx.fillStyle=`rgba(0,217,255,${p.alpha})`;

        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

        ctx.fill();

        p.y-=p.speed;

        if(p.y<-5){

            p.y=canvas.height+5;
            p.x=Math.random()*canvas.width;

        }

    });

    requestAnimationFrame(animate);

}

animate();