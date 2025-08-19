const readline=require('readline');

const r1=readline.Interface({
    input:process.stdin,
    output:process.stdout
});

function display(){
    const message="Welcome to the game of guessing.\nYou can choose the number betwen 1 to 100.\nNo of attempts to guess a number is according to diffculty."
    console.log(message);
};

function easy(){
    const message="You have chosen Easy as you difficulty for this attempt";
    console.log(message);
    let attempts=0;
    const maxAttempts=10;
    function nextAttemp(){
        const randomNumber = Math.floor(Math.random() * 100) + 1;
        r1.question("Guess the No: ",(guess)=>{
            console.log("No pressed by user",guess);
            let number=Number(guess);
            if(randomNumber===number){
                console.log("Hurray you have guessed no correctly ,Party bhai party");
                return;
            }
            else{
                if(attempts<maxAttempts){
                    attempts++;
                    nextAttemp();
                }
                else{
                    console.log("Your attempts are over, Better Luck next time");
                }
            }                                                    
        })
    }
    nextAttemp();    

}


function medium(){
    const message="You have chosen Easy as you difficulty for this attempt";
    console.log(message);
    let attempts=0;
    const maxAttempts=5;
    function nextAttemp(){
        const randomNumber = Math.floor(Math.random() * 100) + 1;
        r1.question("Guess the No: ",(guess)=>{
            console.log("No pressed by user",guess);
            let number=Number(guess);
            if(randomNumber===number){
                console.log("Hurray you have guessed no correctly ,Party bhai party");
                return;
            }
            else{
                if(attempts<maxAttempts){
                    attempts++;
                    nextAttemp();
                }
                else{
                    console.log("Your attempts are over, Better Luck next time");
                }
            }                                                    
        })
    }
    nextAttemp();    

}


function hard(){
    const message="You have chosen Easy as you difficulty for this attempt";
    console.log(message);
    let attempts=0;
    const maxAttempts=3;
    function nextAttemp(){
        const randomNumber = Math.floor(Math.random() * 100) + 1;
        r1.question("Guess the No: ",(guess)=>{
            console.log("No pressed by user",guess);
            let number=Number(guess);
            if(randomNumber===number){
                console.log("Hurray you have guessed no correctly ,Party bhai party");
                return;
            }
            else{
                if(attempts<maxAttempts){
                    console.log("Your Guess is not correct");
                    attempts++;
                    nextAttemp();
                }
                else{
                    console.log("Your attempts are over, Better Luck next time");
                }
            }                                                    
        })
    }
    nextAttemp();    

}

function Diffculty(){
    const level="Three are 3 dificulies in this Game.\n 1.EASY->10\n2. MEDIUM->7\n3.HARD->5";
    let choose;
    console.log(level);
    r1.question("Press No for Difficulty",(levels)=>{

        let level=Number(levels);
        if(level===1){
            easy();
        }
        else if(level===2){
            medium();
        }
        else if(level===3){
            hard();
        }
        else{
            console.log("Wrong Input !\n Give correct input\n");
            Diffculty();
        }
    })
}
display();
Diffculty();

