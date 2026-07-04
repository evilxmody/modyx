// ==========================
// ELEMENTS
// ==========================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const galleryItems = [
  ...document.querySelectorAll(".photo-card img, .photo-card video"),
];

const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalVideo = document.getElementById("modalVideo");

const prevBtn = document.getElementById("prevImage");
const nextBtn = document.getElementById("nextImage");

const currentImage = document.getElementById("currentImage");
const totalImages = document.getElementById("totalImages");

const envelope = document.getElementById("openLetter");
const letterBox = document.getElementById("letterBox");

let currentIndex = 0;
let musicStarted = false;


// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");
        document.body.classList.add("loaded");

    },2500);

});


// ==========================
// MUSIC
// ==========================

musicBtn?.addEventListener("click",()=>{

    if(music.paused){

        music.volume=.35;

        music.play();

        musicBtn.textContent="إيقاف الموسيقى";

    }else{

        music.pause();

        musicBtn.textContent="تشغيل الموسيقى";

    }

});

document.addEventListener("click",()=>{

    if(musicStarted) return;

    musicStarted=true;

    music.volume=.35;

    music.play().catch(()=>{});

},{once:true});


// ==========================
// GALLERY
// ==========================

totalImages.textContent=galleryItems.length;

function showMedia(index){

    currentIndex=index;

    const item=galleryItems[index];

    currentImage.textContent=index+1;

    modalImage.style.display="none";
    modalVideo.style.display="none";

    if(item.tagName==="IMG"){

        modalImage.src=item.src;
        modalImage.style.display="block";

    }else{

        modalVideo.src=item.currentSrc;
        modalVideo.style.display="block";
        modalVideo.play();

    }

    modal.classList.add("open");

    document.body.style.overflow="hidden";

}

galleryItems.forEach((item,index)=>{

    item.addEventListener("click",()=>{

        showMedia(index);

    });

});
// ==========================
// NEXT / PREV
// ==========================

nextBtn?.addEventListener("click",()=>{

    showMedia((currentIndex+1)%galleryItems.length);

});

prevBtn?.addEventListener("click",()=>{

    showMedia((currentIndex-1+galleryItems.length)%galleryItems.length);

});


// ==========================
// CLOSE MODAL
// ==========================

modal?.addEventListener("click",(e)=>{

    if(e.target!==modal) return;

    modal.classList.remove("open");

    modalVideo.pause();
    modalVideo.src="";

    document.body.style.overflow="";

});

document.addEventListener("keydown",(e)=>{

    if(!modal.classList.contains("open")) return;

    if(e.key==="ArrowRight"){

        nextBtn.click();

    }

    if(e.key==="ArrowLeft"){

        prevBtn.click();

    }

    if(e.key==="Escape"){

        modal.classList.remove("open");

        modalVideo.pause();
        modalVideo.src="";

        document.body.style.overflow="";

    }

});


// ==========================
// LETTER
// ==========================

function showerScreenWithHearts(){

    const shapes=["❤","🌹","🌸"];

    for(let i=0;i<120;i++){

        const heart=document.createElement("span");

        heart.innerHTML=shapes[Math.floor(Math.random()*shapes.length)];

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.top=Math.random()*100+"vh";
        heart.style.fontSize=(Math.random()*22+18)+"px";
        heart.style.pointerEvents="none";
        heart.style.zIndex="9999";

        const x=(Math.random()-.5)*500;
        const y=(Math.random()-.5)*500;

        heart.animate([

            {transform:"translate(0,0)",opacity:1},

            {transform:`translate(${x}px,${y}px) scale(1.8)`,opacity:0}

        ],{

            duration:2000,

            easing:"ease-out"

        });

        document.body.appendChild(heart);

        setTimeout(()=>heart.remove(),2000);

    }

}

envelope?.addEventListener("click",()=>{

    envelope.classList.toggle("open");

    letterBox.classList.toggle("show");

    showerScreenWithHearts();

});


// ==========================
// FLOATING HEARTS
// ==========================

function createHeart(){

    const shapes=["❤","🌹","🌸"];

    const el=document.createElement("span");

    el.innerHTML=shapes[Math.floor(Math.random()*shapes.length)];

    el.style.position="fixed";
    el.style.bottom="-20px";
    el.style.left=Math.random()*100+"vw";
    el.style.fontSize=(Math.random()*12+12)+"px";
    el.style.opacity=".35";
    el.style.pointerEvents="none";
    el.style.animation=`floatUp ${Math.random()*5+6}s linear`;

    document.body.appendChild(el);

    setTimeout(()=>{

        el.remove();

    },8000);

}

setInterval(createHeart,500);


// ==========================
// CLICK EFFECT
// ==========================

document.addEventListener("click",(e)=>{

    const shapes=["❤","🌹","🌸"];

    for(let i=0;i<12;i++){

        const el=document.createElement("span");

        el.innerHTML=shapes[Math.floor(Math.random()*shapes.length)];

        el.style.position="fixed";
        el.style.left=e.clientX+"px";
        el.style.top=e.clientY+"px";
        el.style.pointerEvents="none";

        const x=(Math.random()-.5)*200;
        const y=(Math.random()-.5)*200;

        el.animate([

            {transform:"translate(0,0)",opacity:1},

            {transform:`translate(${x}px,${y}px)`,opacity:0}

        ],{

            duration:900

        });

        document.body.appendChild(el);

        setTimeout(()=>el.remove(),900);

    }

});


// ==========================
// HERO BUTTON
// ==========================

document.getElementById("heroBtn")?.addEventListener("click",()=>{

    document.getElementById("gallery")?.scrollIntoView({

        behavior:"smooth"

    });

});