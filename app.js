let gameSqe = [];
let userSeq = [];

let btns = ["yellow","red","purple","green"];

let started = false;
let level = 0;
let highScore = 0;

let h3 = document.querySelector('h3');

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("Game is started");
        started = true;
        levelUp();
    }
});



function btnFlash(btn){
   btn.classList.add("flash");
   setTimeout(function(){
    btn.classList.remove("flash")
   }, 400);
};


function userFlash(btn){
   btn.classList.add("userflash");
   setTimeout(function(){
      btn.classList.remove("userflash")
   }, 250);
};




function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    gameSqe.push(randColor);

    setTimeout(playSequence, 300);
}



function playSequence(){
    let i = 0;

    let interval = setInterval(function(){
        let color = gameSqe[i];
        let btn = document.querySelector(`.${color}`);
        btnFlash(btn);

        i++;

        if(i >= gameSqe.length){
            clearInterval(interval);
        }
    }, 600);
}



function checkAns(idx){
    if(userSeq[idx] === gameSqe[idx]){
        if(userSeq.length === gameSqe.length){
            setTimeout(levelUp, 1000);
        }
    } else {
        let score = level - 1; 

        if(score > highScore){
            highScore = score; 
        }

        h3.innerText = `Game Over! Score: ${score} | High Score: ${highScore} | Press any key to restart`;

        // optional red flash effect
        document.body.style.backgroundColor = "red";
        setTimeout(() => {
            document.body.style.backgroundColor = "white";
        }, 200);

        resetGame();
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute('id');
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

function resetGame(){
    started = false;
    gameSqe = [];
    userSeq = [];
    level = 0;
}

let allBtns = document.querySelectorAll(".btn");
for(let btn of allBtns){
  btn.addEventListener("click", btnPress);
}