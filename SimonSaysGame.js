let gameSeq=[];
let userSeq=[];

let btns=["red","green","yellow","blue"];

let started=false;
let level=0;
let highScore=0;

let h2=document.querySelector('h2');

document.addEventListener('keypress', function(){
    if(started==false){
        console.log("game started");
        started=true;

        levelUp();
 }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=(`level ${level}`);

    let randIdx = Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn= document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}

function checkAns(idx){
    // console.log("current level;",level);
    // let idx=level-1;

    if(userSeq[idx]===gameSeq[idx]){
        // console.log("same value");
        if(userSeq.length==gameSeq.length){
           setTimeout( levelUp , 1000)
;        }
    }
    
    else{
        if(level > highScore){
            highScore=level;
        }
        h2.innerHTML = `game over ! <b>Your Score was <u>${level}</u></b>!!<br>Highest score is ${highScore}!<br> press any key to start.`
        document.querySelector('body').style.backgroundColor="red";
        setTimeout(function(){
              document.querySelector('body').style.backgroundColor="white";
        },300);
        reset();
    }

}

function btnPress (){
    // console.log(this);
    let btn=this;
    btnFlash(btn);

    userColor = btn.getAttribute('id');
    // console.log(userColor);
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
    // console.log(userSeq.length);
}

let allbtns=document.querySelectorAll('.btn');
for (btn of allbtns) {
    btn.addEventListener("click" , btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}



