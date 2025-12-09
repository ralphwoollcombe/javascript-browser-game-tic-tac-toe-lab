//minimum requirements
// Display an empty tic-tac-toe board when the page is initially displayed.
// A player can click on the nine cells to make a move.
// Every click will alternate between marking an X and O.
// Display whose turn it is (X or O).
// The cell cannot be played again once occupied with an X or O.
// Provide win logic and display a winning message.
// Provide logic for a cat’s game (tie), also displaying a message.
// Provide a Reset Game button that will clear the contents of the board.

//pseudocode: 
//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.


/*-------------------------------- Constants --------------------------------*/



/*---------------------------- Variables (state) ----------------------------*/

let board;
let turn; 
let winner;
let tie;


/*------------------------ Cached Element References ------------------------*/

let messageEl = document.querySelector('#message');
let squareEls = document.querySelectorAll('.sqr');
let resetBtnEl = document.querySelector('#reset');
// console.log(messageEl);
// console.log(squareEls);

/*-------------------------------- Functions --------------------------------*/

const init = () => {
    board = ['','','','','','','','',''];
    turn = 'X'; 
    winner = false;
    tie = false;
    render();
};

const render = () => {
    updateBoard();
    updateMessage();
};

const updateBoard = () => {
    board.forEach((element, index) => {
        if (element === 'X') {
             squareEls[index].textContent = 'X';
        } else if (element === 'O') {
            squareEls[index].textContent  = 'O';
        } else if (element === '') {
            squareEls[index].textContent  = '';
        } 
        // else {
        //     board[index] = '';
        //     squareEl[index] = '';
        //     messageEl = 'Letter not valid'};
    });
};

const updateMessage = () => {
    if (winner === false && tie === false) {
        messageEl.textContent = `Take your turn player ${turn}`;
    } else if (winner === false  && tie === true) {
        messageEl.textContent = 'You tied!'
    } else {
        messageEl.textContent = `Congratulations player ${turn}, you have won!`
    }
}

const winningCombos = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6], 
]

const placePiece = (index) => {
    board[index] = `${turn}`;
    console.log(board)
};

const checkForWinner = () => {
   winner = winningCombos.some((element) => {
       return (board[element[0]] !== '') 
        && (board[element[0]] === board[element[1]]) 
        && (board[element[1]] === board[element[2]]) 
    });
};

const checkForTie = () => {
    const noStrings = board.some((el) => {
        return el === '';})
    if (winner === true) {
        return;
    }
    else if (noStrings === true) {
        return tie = false;
    }
    else {tie = true};
};

const switchPlayerTurn = () => {
    if (winner === true) {
        return
    }
    else {
       if (turn === 'X') {
        return turn = 'O'
       } 
       else {return turn = 'X'}
    }
}


init();
placePiece();
 checkForWinner();
 checkForTie();
 

/*----------------------------- Event Listeners -----------------------------*/

const handleClick = (event) => {
    const squareIndex = event.target.id;
    if (board[squareIndex] === 'X' || board[squareIndex] === 'O' || winner === true)
        {return}
    // else if ()
    else {
    placePiece(squareIndex);  
    checkForWinner();
    checkForTie();
    switchPlayerTurn();
    render();
    console.log(winner)
    console.log(tie)
    console.log(turn)
    }
}

    

squareEls.forEach((sqr) => {
    sqr.addEventListener('click', handleClick); 
});

resetBtnEl.addEventListener('click', init);

