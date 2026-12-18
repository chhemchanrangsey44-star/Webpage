// ==========================
// Bubble Animation
// ==========================
function bubble() {

    const b = document.createElement("div");

    b.className = "bubble";

    let size = Math.random() * 15 + 5;

    b.style.width = size + "px";
    b.style.height = size + "px";

    b.style.left = Math.random() * 100 + "vw";

    b.style.animationDuration = (Math.random() * 5 + 5) + "s";

    document.body.appendChild(b);

    setTimeout(() => {
        b.remove();
    }, 10000);
}

setInterval(bubble, 250);


// ==========================
// Ocean Particles
// ==========================
function particle() {

    const p = document.createElement("div");

    p.className = "particle";

    const size = Math.random() * 4 + 1;

    p.style.width = size + "px";
    p.style.height = size + "px";

    p.style.left = Math.random() * 100 + "vw";

    p.style.animationDuration = (Math.random() * 12 + 10) + "s";

    document.querySelector(".particles").appendChild(p);

    setTimeout(() => {
        p.remove();
    }, 22000);
}

setInterval(particle, 120);


// ==========================
// Jellyfish Mouse Movement
// ==========================
const jelly = document.querySelector(".jellyfish");

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (e) => {

    mouseX = (e.clientX - window.innerWidth / 2) / 40;
    mouseY = (e.clientY - window.innerHeight / 2) / 40;

});

function animateJelly() {

    const floatY = Math.sin(Date.now() * 0.0015) * 25;

    jelly.style.transform =
        `translate(${mouseX}px, ${mouseY + floatY}px)`;

    requestAnimationFrame(animateJelly);
}

animateJelly();
document.addEventListener("click",(e)=>{

const ripple=document.createElement("div");

ripple.className="ripple";

ripple.style.left=e.clientX+"px";
ripple.style.top=e.clientY+"px";

document.body.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},1000);

});