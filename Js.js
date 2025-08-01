------------------------// Basic Rock paper Scissor Game // ---------------------------------------------
function get_random_int(){
    let max = 3;
    let min = 1;
    return Math.floor(Math.random()*(max-min+1))+min;
}
function getComputerChoice(){
    switch(get_random_int()){
        case 1:return 'rock';
            break;
        case 2: return 'paper';
            break;
        case 3: return 'scissor';
            break;
    }
}

function getHumanChoice(){
    let user_input = prompt("Enter your choice\nRock, Paper or Scissor:");
    user_input = user_input.toLowerCase();
    return user_input;
}

function Show_Result(winner,human_choice, comp_Choic){
    let winning_statement;
    if (winner=='c'){
        winning_statement = `You Lost! Computer is the winner\n${comp_Choic} beats ${human_choice}`;
        alert(winning_statement);
    }
    else if(winner=='h'){
        winning_statement = `Hurray!!! You won dawg!!!\n${human_choice} beats ${comp_Choic}`;
        alert(winning_statement);
    }
    else alert('Its a draw!!!');
    
}

function score_calc(human_choice, comp_Choice){
    if(human_choice=='rock'&&comp_Choice=='scissor'){
        return 'h';
    }
    else if(human_choice=='rock'&&comp_Choice=='paper'){
        return 'c';
    }
    else if(human_choice=='paper'&&comp_Choice=='rock'){
        return 'h';
    }
    else if(human_choice=='paper'&&comp_Choice=='scissor'){
        return 'c';
    }
    else if(human_choice=='scissor'&&comp_Choice=='rock'){
        return 'c';
    }
    else if(human_choice=='scissor'&&comp_Choice=='paper'){
        return 'h';
    }
    else return 'd';

}

function Play_round(){
    let rounds_to_play = Number(prompt('How many rounds Do you wanna play:'));
    for(let i=0; i<rounds_to_play; i++){
        let human_choice = getHumanChoice();
        let comp_choice =getComputerChoice();
        winner = score_calc(human_choice, comp_choice);
        Show_Result(winner, human_choice, comp_choice);
    }
    

}

Play_round();

