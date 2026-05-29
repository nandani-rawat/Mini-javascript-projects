let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#comp-score");



const gencompchoice=()=>{
  const options=["rock","paper","scissor"];
  const randidx=Math.floor(Math.random()*3);
  return options[randidx];
}

const drawgame=()=>{
  console.log("game was Draw");
  msg.innerText="Game was draw.Play Again!";
    msg.style.backgroundColor="#061A40";
};

const showwinner=(userwin,userchoice, compchoice)=>{
  if(userwin){
    userscore++;
    userscorepara.innerText=userscore;
    console.log("You Win");
    msg.innerText=`You Win! Your ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor="green";
  }
  else{
    computerscore++;
    compscorepara.innerText=compscore;
    console.log("You Lose");
    msg.innerText=`You Lose! ${compchoice} beats your ${userchoice}`;
      msg.style.backgroundColor="red";

  }
}
const playgame=(userchoice)=>{
console.log("user choice=",userchoice);
const compchoice=gencompchoice();
console.log("Computer choice=",compchoice);

if(userchoice ===compchoice){
 drawgame();
}
else{
  let userwin=true;
  if(userchoice ==="rock"){
   userwin= compchoice==="paper"?false:true;
  }
  else if(userchoice === "paper"){
    userwin= compchoice==="scissor"? false :true;
  }
  else{
    userwin=compchoice==="rock"?false :true;
  }
  showwinner(userwin,userchoice ,compchoice);
}
};

choices.forEach((choice) => {
  
  choice.addEventListener("click", () => {
    const userchoice=choice.getAttribute("id");
 
    playgame(userchoice);
  });
});
