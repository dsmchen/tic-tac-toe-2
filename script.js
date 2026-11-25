const gameboard = (() => {
  const columns = 3;
  const rows = 3;
  const board = [];

  for (let i = 0; i < columns; i++) {
    board[i] = [];
    for (let j = 0; j < rows; j++) {
      board[i].push(0);
    }
  }

  const placeMarker = (row, column, marker) => {
    board[row][column] = marker;
  };

  const printBoard = () => {
    console.log(board);
  };

  return { placeMarker, printBoard };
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

  const playRound = (row, column) => {
    console.log(
      `Placing ${activePlayer.name}'s marker ${activePlayer.marker} into row ${row}, column ${column}...`,
    );
    gameboard.placeMarker(row, column, activePlayer.marker);
    gameboard.printBoard();
    switchActivePlayer();
    console.log(`${activePlayer.name}'s turn...`);
  };

  return { playRound };
})();
