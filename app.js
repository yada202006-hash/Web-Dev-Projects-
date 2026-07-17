let gameseq=[];
let userseq=[];
let started =false;
let level=0;
let  highestScore=0;

let btns=["red","yellow","green","purple"];

let  h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
        levelup();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },500);
};

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash")
    },500);
};

function levelup(){
    level++;
    h2.innerText=`level ${level}`;
    userseq=[];

    let randIdx=Math.floor(Math.random()*4);
    let randcolor=btns[randIdx];
    let randbtn=document.querySelector(`.${randcolor}`);
    
    gameseq.push(randcolor);
    console.log(randcolor);
    gameFlash(randbtn);
};

function checkAns(idx){
    // let idx=level-1;
    if(gameseq[idx]===userseq[idx]){
        if(gameseq.length==userseq.length){
            setTimeout(levelup,500);
        }
    }
    else{
        let h3=document.querySelector("#high-score");
        if(highestScore<level){
            highestScore=level;
            h3.innerHTML=`<b>Highest Score${highestScore}</b>`;
            h3.style.color="blue";
        }
        h2.innerHTML=`Game Over!! your score is <b>${level}<br> press any key to start again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },200);
        reset();
    }
};

function btnPressed(){
    console.log(this);
    let btn=this;

    userFlash(btn);
    usercolor=btn.getAttribute("id");
    console.log(usercolor);

    userseq.push(usercolor);

    checkAns(userseq.length-1);
};

let allbtn=document.querySelectorAll(".btn");
for(btn of allbtn){
    btn.addEventListener("click",btnPressed);
};
function reset(){
    started=false;
    userseq=[];
    gameseq=[];
    level=0;
}