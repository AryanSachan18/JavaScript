let boxes=document.querySelectorAll(".box");
const winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let msg=document.querySelector(".winner");
let newGameBtn=document.querySelector(".newBtn");
let msgDiv=document.querySelector(".newGame");
let resetBtn=document.querySelector(".reset");

let turnX=true;




boxes.forEach((box) =>{
    box.addEventListener("click",() => {
        if(turnX){
            box.innerText="X";
            box.style.color="#00F0FF"
            turnX=false;
        }
        else{
            box.innerText="O"
            box.style.color="#FF007F"
            turnX=true;
        }
        box.disabled=true;
        draw();
        checkWinner();
        

    });


});
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled=true;
    }
};



const draw =() => {
    for(let box of boxes){
        if (box.disabled==false){
            return;
        }
    }
    msg.innerText="Match is drawn";
    msgDiv.classList.remove("hide");
}
const checkWinner = () =>{
    for(pattern of winPatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;

        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                showWinner(pos1);
            }
            
        }
    }
}

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }

};
const resetGame =() =>{
    turnX=true;
    enableBoxes();
    msgDiv.classList.add("hide");
}
const showWinner = (winner) =>{
    msg.innerText=`Congratulations! Winner is ${winner}`;
    msgDiv.classList.remove("hide");
    disableBoxes();

}
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);




    
    


