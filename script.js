// =========================
// ELEMENTS
// =========================

const bootScreen = document.getElementById("bootScreen");
const archiveScreen = document.getElementById("archiveScreen");

const desktopImage = document.getElementById("desktopImage");
const folderImage = document.getElementById("folderImage");

const cursor = document.getElementById("cursor");

const popup = document.getElementById("popup");

const glitch = document.getElementById("glitchOverlay");

const bootSound = document.getElementById("bootSound");
const clickSound = document.getElementById("clickSound");
const glitchSound = document.getElementById("glitchSound");

const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const line3 = document.getElementById("line3");
const line4 = document.getElementById("line4");

// =========================
// TEXT
// =========================

const bootText = [

"INITIALIZING...",

"CONNECTING TO LOCAL ARCHIVE...",

"VERIFYING DATABASE...",

"ACCESS GRANTED"

];

// =========================
// UTIL
// =========================

function sleep(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

async function typeText(element,text){

    element.innerHTML="";

    for(let i=0;i<text.length;i++){

        element.innerHTML+=text[i];

        await sleep(35);

    }

}

// =========================
// BOOT
// =========================

async function boot(){

    try{

        bootSound.play();

    }catch(e){}

    await typeText(line1,bootText[0]);

    await sleep(350);

    await typeText(line2,bootText[1]);

    await sleep(350);

    await typeText(line3,bootText[2]);

    await sleep(350);

    await typeText(line4,bootText[3]);

    await sleep(800);

    bootScreen.style.opacity="0";

    await sleep(500);

    bootScreen.remove();

    archiveScreen.classList.remove("hidden");

    document.getElementById("flash").style.opacity=".35";

    await sleep(80);

    document.getElementById("flash").style.opacity="0";

    startDesktop();

}

// =========================
// CURSOR POSITION
// =========================

function getPoint(xPercent, yPercent){

    const rect = desktopImage.getBoundingClientRect();

    return {

        x : rect.left + rect.width * (xPercent / 100),

        y : rect.top + rect.height * (yPercent / 100)

    };

}

// =========================
// CURSOR MOVE
// =========================

async function moveCursor(xPercent, yPercent, duration = 1200){

    const target = getPoint(xPercent, yPercent);

    const startX = parseFloat(cursor.dataset.x || window.innerWidth * 0.15);
    const startY = parseFloat(cursor.dataset.y || window.innerHeight * 0.85);

    const start = performance.now();

    return new Promise(resolve=>{

        function frame(time){

            let t = (time - start) / duration;

            if(t > 1) t = 1;

            // Ease Out Cubic
            const ease = 1 - Math.pow(1 - t, 3);

            const curve = Math.sin(t * Math.PI) * 18;

            const x = startX + (target.x - startX) * ease;

            const y = startY + (target.y - startY) * ease - curve;

            cursor.style.left = x + "px";
            cursor.style.top = y + "px";

            cursor.dataset.x = x;
            cursor.dataset.y = y;

            if(t < 1){

                requestAnimationFrame(frame);

            }else{

                resolve();

            }

        }

        requestAnimationFrame(frame);

    });

}

// =========================
// DOUBLE CLICK
// =========================

async function doubleClick(){

    try{

        clickSound.currentTime = 0;
        clickSound.play();

    }catch(e){}

    cursor.style.transform="translate(-50%,-50%) scale(.88)";

    await sleep(90);

    cursor.style.transform="translate(-50%,-50%) scale(1)";

    await sleep(80);

    try{

        clickSound.currentTime = 0;
        clickSound.play();

    }catch(e){}

    cursor.style.transform="translate(-50%,-50%) scale(.88)";

    await sleep(90);

    cursor.style.transform="translate(-50%,-50%) scale(1)";

}

// =========================
// DESKTOP SEQUENCE
// =========================

async function startDesktop(){

    // 시작 위치 (좌측 아래)
    cursor.style.left = "150px";
    cursor.style.top = window.innerHeight - 120 + "px";

    cursor.dataset.x = 150;
    cursor.dataset.y = window.innerHeight - 120;

    await sleep(700);

    // 생존일지
    await moveCursor(37,31,1400);

    await sleep(800);

    // 구출일지
    await moveCursor(56,31,1200);

    await sleep(300);

    await doubleClick();

    await sleep(350);

    // 화면 전환
    desktopImage.style.opacity = "0";

    folderImage.style.opacity = "1";

    await sleep(450);

    startFolder();

}

// =========================
// FOLDER
// =========================

async function startFolder(){

    // 첫 번째 파일
    await moveCursor(35,24,1200);

    await sleep(300);

    await doubleClick();

    await sleep(150);

    // 글리치
    glitch.classList.add("glitch");

    try{

        glitchSound.currentTime = 0;
        glitchSound.play();

    }catch(e){}

    await sleep(150);

    glitch.classList.remove("glitch");

    await sleep(250);

    popup.classList.remove("hidden");

}

// =========================
// BUTTON
// =========================

document
.getElementById("yesButton")
.addEventListener("click",()=>{

    document.body.style.transition="opacity .5s";

    document.body.style.opacity="0";

    setTimeout(()=>{

        location.href="main.html";

    },500);

});

document
.getElementById("noButton")
.addEventListener("click",()=>{

    popup.classList.add("hidden");

});

// =========================
// START
// =========================

window.addEventListener("load",()=>{

    boot();

});