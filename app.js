let gameSeq = [];
let userSeq = [];
let btns = ["yellow","red","purple","green"];
let started = false;
let level = 0;



let h3 = document.querySelector("h3"); 


document.addEventListener("click", function(){
    if (!started) {
        console.log("game is started");
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 200);
}


function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 200);
}


function levelUp() {
    level = level + 1;
    h3.innerText = `Level ${level}`;
    let randIndx = Math.floor(Math.random() * 3);
    let randColor = btns[randIndx];
    let randbtn = document.querySelector(`.${randColor}`);
    // console.log(randColor);
    // console.log(randIndx);
    // console.log(randbtn);

    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randbtn);
}


function checkAns(){
    // console.log("curr level : ", level);
    let idx = level - 1;
    if(userSeq[idx] === gameSeq[idx]){

    
        console.log("same value");
    }else{
        h3.innerText = `Game Over! press any key to start`;
    }
}



function btnPress(){
    console.log(this);
    let btn = this;
    userflash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns();
}



let allBtn = document.querySelectorAll(".btn");
for(btn of allBtn){
    btn.addEventListener("click", btnPress);
}  