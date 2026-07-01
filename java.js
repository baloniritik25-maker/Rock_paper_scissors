function getComputerChoice()
{
    let n = Math.floor(Math.random()*3);
    if (n==0) return "ROCK";
    else if(n==1)return "PAPER";
    else{ return "SCISSOR"}
}

function getHumanChoice()
{
    let choice =prompt("Enter your choice");
     
    return choice.toUpperCase();
}
let humanScore=0 ;
let computerScore = 0;
 


let humanSelection = getHumanChoice();
let computerSelection=getComputerChoice();

function playRound(humanSelection,computerSelection)
{
     
    
        if(humanSelection === "ROCK" && computerSelection ==="PAPER") return computerScore++;
        else if (humanSelection == "PAPER" && computerSelection == "SCISSOR") return computerScore++;
        else if   (humanSelection=="SCISSOR" && computerSelection=="ROCK")return computerScore++; 
        else if(humanSelection == computerSelection ) return;
        else{ return humanScore++}
        
    }
    
    
  