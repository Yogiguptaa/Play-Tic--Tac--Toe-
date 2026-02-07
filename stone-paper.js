let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")
const gencompchoice = () => {
    let options = ["rock", "paper", "scissors"];
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx];
};

const draw = () => {
    console.log("Game is Drawn");
    msg.innerText="Draw!"
    
};

const showwin = (userwin) => {
    if (userwin) {
        console.log("You won");
    
        msg.innerText="You Won!"
        msg.computedStyleMap.backgroundColor="black";
    } else {
        console.log("You Lose");
        msg.innerText="You Lose!"
           msg.computedStyleMap.backgroundColor="Red";
    }
};

const playgame = (userchoice) => {
    console.log("user choice= ", userchoice);
    const compchoice = gencompchoice();
    console.log("Comp choice is", compchoice);

    if (userchoice === compchoice) {
        draw();
    } else {
        let userwin = true;
        if (userchoice === "rock") {
            userwin = compchoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            userwin = compchoice === "scissors" ? false : true;
        } else if (userchoice === "scissors") {
            userwin = compchoice === "rock" ? false : true;
        }
        showwin(userwin);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.id;
        playgame(userchoice);
    });
});