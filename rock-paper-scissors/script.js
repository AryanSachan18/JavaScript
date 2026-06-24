let userScore=0;
let compScore=0;
let userChoice="";

let rock=document.querySelector(".rock");
let paper=document.querySelector(".paper");
let scissor=document.querySelector(".scissor");

let mySelected=document.querySelector(".myselected");
let cpuSelected=document.querySelector(".CPUselected");
let draw=document.querySelector(".result");

let msg=document.querySelector(".msg");
let choose=document.querySelector(".choose");
let waiting=document.querySelector(".waiting");

rock.addEventListener("click",() =>{
    userChoice="rock";
    mySelected.innerText="🪨"
    choose.style.visibility="hidden"
    waiting.style.visibility="hidden"
    playGame(userChoice);
})
paper.addEventListener("click",() =>{
    userChoice="paper";
    mySelected.innerText="📄"
    choose.style.visibility="hidden"
    waiting.style.visibility="hidden"
    playGame(userChoice);
})
scissor.addEventListener("click",() =>{
    userChoice="scissor";
    mySelected.innerText="✂️";
    choose.style.visibility="hidden"
    waiting.style.visibility="hidden"
    playGame(userChoice);
})

const compChoice = () =>{
    let arr=["rock","paper","scissor"];
    let x=arr[Math.floor(Math.random()*3)];
    if(x==="rock"){
        cpuSelected.innerText="🪨";
    }
    else if(x==="paper"){
        cpuSelected.innerText="📄";
    }
    else{
        cpuSelected.innerText="✂️";
    }
   
    return x

}

const playGame = (userChoice) => {
    const CPUchoice=compChoice();
    checkWinner(userChoice,CPUchoice);

}
let myscore=document.querySelector("#myScore");
let compscore=document.querySelector("#compScore");
const checkWinner = (userChoice,CPUchoice) => {
    if(userChoice===CPUchoice){
        msg.innerText="Match is Drawn";
        msg.style.color="black";
        
        
    }
    else if(userChoice==="rock"){
        if(CPUchoice==="paper"){
            compScore++;
            compscore.innerText=compScore;
            compscore.style.fontWeight="bold";
            msg.innerText="You Lost! paper beats your rock";
            msg.style.color="red";
            
        }
        else{
            userScore++;
            myscore.innerText=userScore;
            myscore.style.fontWeight="bold";
            msg.innerText="You Won! your rock beats scissor"
            msg.style.color="green";
        }
    }
    else if(userChoice==="paper"){
        if(CPUchoice==="scissor"){
            compScore++;
            compscore.innerText=compScore;
            compscore.style.fontWeight="bold";
            msg.innerText="You Lost! scissor beats your paper";
            msg.style.color="red";
        }
        else{
            userScore++;
            myscore.innerText=userScore;
            myscore.style.fontWeight="bold";
            msg.innerText="You Won! your paper beats rock";
            msg.style.color="green";
        }
    }
    else{
        if(CPUchoice==="rock"){
            compScore++;
            compscore.innerText=compScore;
            compscore.style.fontWeight="bold";
            
            msg.innerText="You Lost! rock beats your scissor";
            msg.style.color="red";
        }
        else{
            userScore++;
            myscore.innerText=userScore;
            myscore.style.fontWeight="bold";
            msg.innerText="You Won! your scissor beats paper";
            msg.style.color="green";
        }
    }
     draw.classList.remove("hide");

}

let resetGame=document.querySelector(".reset");
resetGame.addEventListener("click",() => {
    draw.classList.add("hide");
    compScore=0;
    userScore=0;
    compscore.innerText="0";
    myscore.innerText="0";
    mySelected.innerText="-";
    cpuSelected.innerText="-";
    choose.style.visibility="visible";
    waiting.style.visibility="visible";

})