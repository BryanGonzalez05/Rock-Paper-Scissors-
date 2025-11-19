//button effects
const buttons = document.querySelectorAll(".gameButtons"); // assuming it's a class

buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        button.classList.add("hover");
    })

    button.addEventListener("mouseout", event =>{
        button.classList.remove("hover");
    });
    
});


//game function
const options = ["rock", "paper", "scissor"];
const tieBox = document.getElementById("TieScoreBoard");
const humanBox = document.getElementById("HumanScoreBoard");
const computerBox = document.getElementById("computerScoreBoard");
const hr = document.getElementById("insertHere");

let humanOption;
let computerOption;
let humanScore = 0;
let computerScore = 0;
let tieScore = 0;

options.forEach(option =>{
    let button = document.getElementById(option + "Button");
    button.addEventListener("click", event =>{
        humanOption = option;
        console.log(humanOption);

        let random = Math.floor(Math.random()*3); //0-2
        computerOption = options[random];
        
        let newDiv = document.createElement("div");

        switch(humanOption){
            case "rock":
                if(computerOption === "rock"){
                    newDiv.classList.add("tie")
                    newDiv.textContent = `Human picked ${humanOption} and computer picked ${computerOption}. TIE!`;
                    tieScore++;
                    tieBox.textContent = `Tie: ${tieScore}`; 
                }
                else if(computerOption === "paper"){
                    newDiv.classList.add("computerWin")
                    newDiv.textContent = `Human picked ${humanOption} and lost to computer's ${computerOption}.`;
                    computerScore++;
                    computerBox.textContent = `Computer wins: ${computerScore}`;
                }
                else {
                    newDiv.classList.add("humanWin")
                    newDiv.textContent = `Human picked ${humanOption} and beat to computer's ${computerOption}.`;
                    humanScore++;
                    humanBox.textContent = `Human wins: ${humanScore}`;
                }
                break;
                
            case "paper":
                if(computerOption === "paper"){
                    newDiv.classList.add("tie")
                    newDiv.textContent = `Human picked ${humanOption} and computer picked ${computerOption}. TIE!`;
                    tieScore++;
                    tieBox.textContent = `Tie: ${tieScore}`; 
                }
                else if(computerOption === "scissor"){
                    newDiv.classList.add("computerWin")
                    newDiv.textContent = `Human picked ${humanOption} and lost to computer's ${computerOption}.`;
                    computerScore++;
                    computerBox.textContent = `Computer wins: ${computerScore}`;
                }
                else {
                    newDiv.classList.add("humanWin")
                    newDiv.textContent = `Human picked ${humanOption} and beat to computer's ${computerOption}.`;
                    humanScore++;
                    humanBox.textContent = `Human wins: ${humanScore}`;
                }
                break;
            
            case "scissor":
                if(computerOption === "scissor"){
                    newDiv.classList.add("tie")
                    newDiv.textContent = `Human picked ${humanOption} and computer picked ${computerOption}. TIE!`;
                    tieScore++;
                    tieBox.textContent = `Tie: ${tieScore}`; 
                }
                else if(computerOption === "rock"){
                    newDiv.classList.add("computerWin")
                    newDiv.textContent = `Human picked ${humanOption} and lost to computer's ${computerOption}.`;
                    computerScore++;
                    computerBox.textContent = `Computer wins: ${computerScore}`;
                }
                else {
                    newDiv.classList.add("humanWin")
                    newDiv.textContent = `Human picked ${humanOption} and beat to computer's ${computerOption}.`;
                    humanScore++;
                    humanBox.textContent = `Human wins: ${humanScore}`;
                }
                break;
        }

       document.getElementById("history").prepend(newDiv);
        });      
    });



