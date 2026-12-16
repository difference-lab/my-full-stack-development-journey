let firstCard = 2;
let secondCard = 11;

let sum = firstCard + secondCard;
let hasBlackjack = false;

if (sum <= 20) {
    console.log("do you want to draw another cars?")
    
}else if (sum === 21) {
    console.log("whoa!, you've got blackjack")
    hasBlackjack = true;
    
}else {
    console.log("you are out of the game")
    
}
console.log(hasBlackjack);