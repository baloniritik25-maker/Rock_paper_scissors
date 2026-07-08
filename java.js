
let humanScore=0 ;
let computerScore = 0;
let total_match =0;
let humanSelection="";
let computerSelection="";

const btn = document.querySelectorAll("button");
const human = document.querySelector(".human");
const comp = document.querySelector(".comp");

const controller = new AbortController();
 
    btn.forEach((button)=>{
        button.addEventListener("click", (e)=>{
           let selection = button.className;
        
          switch(selection)
          {
              case 'rock':
                  humanSelection="ROCK";
                  break;
                  
                  case 'paper':
                      humanSelection="PAPER";
                      
                      break;
                      
                      case 'scissors':
                          humanSelection="SCISSOR";  
                          break;
                          
                          default:
                              console.log("NIgga wasted");
                           }
                           
               
                   computerSelection=getComputerChoice();
                   playRound(humanSelection,computerSelection);
                   
                   print_score();

                   if(total_match === 5)
                   {
                    check_winner();
                    controller.abort(); // 4. This stops all event listeners instantly!
                    console.log("Game over. Buttons disabled.");
                 
                 }  
                    
                }, {signal: controller.signal });
                   
               });
 
                
               
 
 
function getComputerChoice()
{
    let n = Math.floor(Math.random()*3);
    if (n==0) return "ROCK";
    else if(n==1)return "PAPER";
    else{ return "SCISSOR"}
}


function playRound(humanSelection,computerSelection)
{
    
    total_match++;
        if(humanSelection === "ROCK" && computerSelection ==="PAPER") return computerScore++;
        else if (humanSelection == "PAPER" && computerSelection == "SCISSOR") return computerScore++;
        else if   (humanSelection=="SCISSOR" && computerSelection=="ROCK")return computerScore++; 
        else if(humanSelection == computerSelection ) return;
        else{ return humanScore++}
        
    }
    
    
    
    function print_score()
    {
        human.textContent = `your choice: ${humanSelection} , your score: ${humanScore}`;
        comp.textContent=`computer choice: ${computerSelection},comp score:${computerScore}`;
    }
function check_winner()
{
    
    
    const win = document.querySelector(".winner");
    
    if(humanScore>computerScore)   win.textContent = ("You have won the game");
    else if(humanScore<computerScore){  win.textContent = ("You have lost the game..")}
    else{  win.textContent = ("Its a draw")}

    

}
   

           