const gameboard = (() => {
  const COLUMNS = 3;
  const ROWS = 3;
  const board = [];

  for (let i = 0; i < COLUMNS; i++) {
    board[i] = [];
    for (let j = 0; j < ROWS; j++) {
      board[i].push(0);
    }
  }

  const placeMarker = (row, column, marker) => {
    board[row][column] = marker;
  };

  const printBoard = () => {
    console.log(board);
  };

  const getBoard = () => board;

  return { placeMarker, printBoard, getBoard };
})();

const createPlayer = (name, marker) => {
  return { name, marker };
};

const playerOne = createPlayer('Player One', 'o');
const playerTwo = createPlayer('Player Two', 'x');

const gameController = ((p1 = playerOne, p2 = playerTwo) => {
  const players = [p1, p2];

  let activePlayer = players[0];

  const switchActivePlayer = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const countFreeCells = (parentArray) => {
    let count = 0;
    parentArray.forEach((childArray) => {
      childArray.forEach((element) => {
        if (element === 0) {
          count++;
        }
      });
    });
    return count;
  };

  const validateWin = (board) => {
    // horizontal
    boardString = JSON.stringify(board);
    if (
      boardString.includes('["o","o","o"]') ||
      boardString.includes('["x","x","x"]')
    )
      return true;

    // vertical
    if (board[0][0] === 'o' && board[1][0] === 'o' && board[2][0] === 'o')
      return true;
    if (board[0][0] === 'x' && board[1][0] === 'x' && board[2][0] === 'x')
      return true;
    if (board[0][1] === 'o' && board[1][1] === 'o' && board[2][1] === 'o')
      return true;
    if (board[0][1] === 'x' && board[1][1] === 'x' && board[2][1] === 'x')
      return true;
    if (board[0][2] === 'o' && board[1][2] === 'o' && board[2][2] === 'o')
      return true;
    if (board[0][2] === 'x' && board[1][2] === 'x' && board[2][2] === 'x')
      return true;

    // diagonal
    if (board[0][0] === 'o' && board[1][1] === 'o' && board[2][2] === 'o')
      return true;
    if (board[0][0] === 'x' && board[1][1] === 'x' && board[2][2] === 'x')
      return true;
    if (board[0][2] === 'o' && board[1][1] === 'o' && board[2][0] === 'o')
      return true;
    if (board[0][2] === 'x' && board[1][1] === 'x' && board[2][0] === 'x')
      return true;

    // invalid win
    return false;
  };

  const playRound = (row, column) => {
    console.log(
      `Placing ${activePlayer.name}'s marker ${activePlayer.marker} into row ${row}, column ${column}...`,
    );
    gameboard.placeMarker(row, column, activePlayer.marker);
    gameboard.printBoard();

    let isWin = false;
    const freeCells = countFreeCells(gameboard.getBoard());
    if (freeCells < 5) {
      isWin = validateWin(gameboard.getBoard());
    }
    if (isWin) {
      console.log(`Game over! ${activePlayer.name} wins!`);
    } else if (!isWin && freeCells === 0) {
      console.log("Game over! It's a tie!");
    } else {
      switchActivePlayer();
      console.log(`${activePlayer.name}'s turn...`);
    }
  };

  return { playRound };
})();

const displayController = (() => {
  const container = document.getElementById('container');
  const board = gameboard.getBoard();

  board.forEach((row, rowIndex) => {
    row.forEach((cell, cellIndex) => {
      const cellButton = document.createElement('button');
      cellButton.classList.add('cell');
      cellButton.dataset.row = rowIndex;
      cellButton.dataset.column = cellIndex;
      container.appendChild(cellButton);
    });
  });
})();
