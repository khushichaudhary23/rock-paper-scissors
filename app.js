let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg"); 

const userscore1=document.querySelector("#user-score");
const compscore1=document.querySelector("#comp-score");


const gencompChoice=()=>{
    const options=["rock", "paper", "scissors"];
    const index= Math.floor(Math.random()*3);
    return options[index];
};
 
const showWinner=(userWin, userChoice, compchoice)=>{
    if(userWin)
    {
        userScore++; 
        userscore1.innerText=userScore;
        msg.innerText=`You Won! your ${userChoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compscore1.innerText=compScore;
        msg.innerText=`You lose. ${compchoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }

};

 const playgame=(userChoice)=>{
    
    const compchoice= gencompChoice();
    

    if(userChoice===compchoice){
        msg.innerText="Game was draw. Play again";
        msg.style.backgroundColor="rgb(8, 8, 93)";
    } else{
        let userWin=true;
        if(userChoice==="rock"){
           userWin= compchoice==="paper"? false:true;
        }
        else if(userChoice==="paper"){
            userWin= compchoice==="scissors"? false:true;
        }
        else{
            userWin=compchoice==="rock"? false:true;
        }
        showWinner(userWin,userChoice,compchoice);

         
    }

 };
choices.forEach((choice)=> {
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playgame(userChoice);
    });
});