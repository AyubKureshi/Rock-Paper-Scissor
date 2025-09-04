// let userScore = 0;
// let computerScore = 0;

// const genCompChoice = () => {
//     const options = ["rock", "paper", "scissor"];
//     const randchoice = Math.floor(Math.random() * 3);
//     return options[randchoice];
// };

// const userScoreBoard = document.querySelector("#user-score");
// const compScoreBoard = document.querySelector("#comp-score");

// const msg = document.querySelector("#msg");
// const showWinner = (userWin, userChoice, compChoice) => {
//     if(userWin) {
//         userScore++;
//         userScoreBoard.innerText = userScore;
//         msg.innerText = `You Win! 🎉 Your ${userChoice} beats Computer's ${compChoice}` ;
//         msg.style.backgroundColor = "green";
//     }
//     else {
//         computerScore++;
//         compScoreBoard.innerText = computerScore;
//         msg.innerText = `You Lose! 😞 Computer's ${compChoice} beats Your ${userChoice}`;
//         msg.style.backgroundColor = "red";
//     }
// };

// const drawGame = () => {
//     msg.innerText = "It's a Draw! Play Again";
//     msg.style.backgroundColor = "rgb(10, 5, 52)";
// };

// const playGame = (userChoice) => {
//     const compChoice = genCompChoice();

//     if(userChoice === compChoice) {
//         drawGame();
//     }else{
//         let userWin = true;
//         if(userChoice === "rock") {
//             userWin = compChoice === "paper" ? false : true;
//         }
//         else if(userChoice === "paper") {
//             userWin = compChoice === "scissor" ? false : true;
//         }
//         else {
//             userWin = compChoice === "rock" ? false : true;
//         }
//         showWinner(userWin, userChoice, compChoice);
//     }
// };

// const choices = document.querySelectorAll(".choice");
// choices.forEach((choice) => {
//     choice.addEventListener("click", () => {
//         const userChoice = choice.getAttribute("id");
//         playGame(userChoice);
//     });
// });

let userScore = 0;
let computerScore = 0;
const choices = document.querySelectorAll(".choice");
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randChoice = Math.floor(Math.random() * 3);
    return options[randChoice];
}
const msg = document.querySelector("#msg");
const drawGame = () => {
    msg.innerText = "It's a Draw! Play Again";
    msg.style.backgroundColor = "rgb(10, 5, 52)";
}
const userScoreBoard = document.querySelector("#user-score");
const compScoreBoard = document.querySelector("#comp-score");
const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScoreBoard.innerText = userScore;
        msg.innerText = `You Win! 🎉 Your ${userChoice} beats Computer's ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else {
        computerScore++;
        compScoreBoard.innerText = computerScore;
        msg.innerText = `You Lose! 😞 Computer's ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}
const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    if(userChoice === compChoice) {
        drawGame();
    }
    else {
        let userWin = true;
        if(userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}