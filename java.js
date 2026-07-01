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
