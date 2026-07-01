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
let total_match =0;


let humanSelection = getHumanChoice();
let computerSelection=getComputerChoice();

function playRound(humanSelection,computerSelection)
{
     
    total_match++;
        if(humanSelection === "ROCK" && computerSelection ==="PAPER") return computerScore++;
        else if (humanSelection == "PAPER" && computerSelection == "SCISSOR") return computerScore++;
        else if   (humanSelection=="SCISSOR" && computerSelection=="ROCK")return computerScore++; 
        else if(humanSelection == computerSelection ) return;
        else{ return humanScore++}
        
    }
    
    
    
    function playGame()
    {
        while(total_match < 5)
        {
           humanSelection = getHumanChoice();
            computerSelection=getComputerChoice();
        playRound(humanSelection , computerSelection);
        console.log("Score of you: ",humanScore,humanSelection);
        console.log("score of computer",computerScore,computerSelection);

            console.log(total_match);
    }
}
    playGame();
    if(humanScore>computerScore) console.log("You have won the game");
    else if(humanScore<computerScore){ console.log("You have lose the game..")}
    else{console.log("Its a draw")}
 
 