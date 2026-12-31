//creating a game where number is keep asked until user guessed correct number

let number=46;
let guess=prompt("Enter a number");
while(number!=guess){
    alert("Not a correct guess \n try again!!!")
    guess=prompt("Guess Again")

}
alert("You got it")