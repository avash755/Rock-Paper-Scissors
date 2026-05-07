let userScore = 0;
let comScore = 0;

const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetButton = document.querySelector("#reset-button");

const choices = document.querySelectorAll(".choice");

const genCompChoice = () =>{
    let options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    //G c c
    const comChoice = genCompChoice();
    console.log("comp choice = ", comChoice);


    if(userChoice === comChoice){
        drawGame();
    } 
    else{
        let userWin = true;
        if(userChoice === "rock") {
            // sci, pap
            userWin = comChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            // sci, roc
            userWin = comChoice === "scissors" ? false : true;
        }
        else{
            // roc, pap
            userWin = comChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, comChoice);
    }
}


    


choices.forEach((choice) =>{
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

const drawGame = () =>{
    console.log("game was DRAW");
    msg.innerText = "Draw";
    msg.style.backgroundColor = "purple";
}

const showWinner = (userWin, userChoice, comChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("you win");
        msg.innerText = `You win! Your ${userChoice} beats ${comChoice}`;
        msg.style.backgroundColor = "green";

    }
    else{
        comScore++;
        compScorePara.innerText = comScore;
        console.log("you lose");
        msg.innerText = `You Lose! ${comChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";

    }
}

//                                                  RESET OPTION

const reset = () =>{
    userScore = 0;
    comScore = 0;
    userScorePara.innerText = userScore;
    compScorePara.innerText = comScore;
    msg.innerText = "Play Your Move";
    msg.style.backgroundColor = "black";

}

resetButton.addEventListener("click", reset);


// 