const gameboard = (() => {
  const COLUMNS = 3;
  const ROWS = 3;
  const board = [];

  const setBoard = () => {
    for (let i = 0; i < COLUMNS; i++) {
      board[i] = [];
      for (let j = 0; j < ROWS; j++) {
        board[i].push(0);
      }
    }
  };

  const placeMarker = (row, column, marker) => {
    board[row][column] = marker;
  };

  const getBoard = () => board;

  return { setBoard, placeMarker, getBoard };
})();

const createPlayer = (name, marker) => {
  return { name, marker };
};

const playerOne = createPlayer('Player One', 'O');
const playerTwo = createPlayer('Player Two', 'X');

const gameController = ((p1 = playerOne, p2 = playerTwo) => {
  const players = [p1, p2];

  let activePlayer = players[0];

  const switchActivePlayer = (isRestart = false) => {
    if (isRestart) {
      activePlayer = players[0];
    } else {
      activePlayer = activePlayer === players[0] ? players[1] : players[0];
    }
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
      boardString.includes('["O","O","O"]') ||
      boardString.includes('["X","X","X"]')
    )
      return true;

    // vertical
    if (board[0][0] === 'O' && board[1][0] === 'O' && board[2][0] === 'O')
      return true;
    if (board[0][0] === 'X' && board[1][0] === 'X' && board[2][0] === 'X')
      return true;
    if (board[0][1] === 'O' && board[1][1] === 'O' && board[2][1] === 'O')
      return true;
    if (board[0][1] === 'X' && board[1][1] === 'X' && board[2][1] === 'X')
      return true;
    if (board[0][2] === 'O' && board[1][2] === 'O' && board[2][2] === 'O')
      return true;
    if (board[0][2] === 'X' && board[1][2] === 'X' && board[2][2] === 'X')
      return true;

    // diagonal
    if (board[0][0] === 'O' && board[1][1] === 'O' && board[2][2] === 'O')
      return true;
    if (board[0][0] === 'X' && board[1][1] === 'X' && board[2][2] === 'X')
      return true;
    if (board[0][2] === 'O' && board[1][1] === 'O' && board[2][0] === 'O')
      return true;
    if (board[0][2] === 'X' && board[1][1] === 'X' && board[2][0] === 'X')
      return true;

    // invalid win
    return false;
  };

  const playRound = (row, column) => {
    const board = gameboard.getBoard();

    if (board[row][column] !== 0) return;

    gameboard.placeMarker(row, column, activePlayer.marker);
    displayController.renderCells();

    let isWin = false;
    const freeCells = countFreeCells(board);
    if (freeCells < 5) {
      isWin = validateWin(board);
    }
    if (isWin) {
      displayController.renderMessage(
        `Game over! ${activePlayer === players[0] ? displayController.playerNames[0] : displayController.playerNames[1]} wins!`,
      );
      displayController.renderGameOverBoard();
    } else if (!isWin && freeCells === 0) {
      displayController.renderMessage("Game over! It's a tie!");
      displayController.renderGameOverBoard();
    } else {
      displayController.renderMessage(
        `${activePlayer === players[0] ? displayController.playerNames[1] : displayController.playerNames[0]}'s turn...`,
      );
      switchActivePlayer();
    }
  };

  return { playRound, switchActivePlayer };
})();

const displayController = (() => {
  const form = document.getElementById('form');
  const gameboardDisplay = document.getElementById('gameboard-display');
  const restart = document.getElementById('restart');
  const container = document.getElementById('container');
  const board = gameboard.getBoard();
  let playerNames = [];

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    for (const [key, value] of formData) {
      playerNames.push(value);
    }

    gameboard.setBoard();
    renderCells();
    renderMessage(`${playerNames[0]}'s turn...`);
    form.style.display = 'none';
    gameboardDisplay.style.display = 'block';
  });

  restart.addEventListener('click', () => {
    gameboard.setBoard();
    renderCells();
    gameController.switchActivePlayer(true);
    form.style.display = 'flex';
    gameboardDisplay.style.display = 'none';
  });

  const handleCellButtonClick = (e) => {
    const cellButton = e.target;
    gameController.playRound(cellButton.dataset.row, cellButton.dataset.column);
  };

  const renderCells = () => {
    container.replaceChildren();
    board.forEach((row, rowIndex) => {
      row.forEach((cell, cellIndex) => {
        const cellButton = document.createElement('button');
        cellButton.classList.add('cell');
        cellButton.dataset.row = rowIndex;
        cellButton.dataset.column = cellIndex;
        cellButton.textContent = cell === 0 ? '' : cell;
        cellButton.addEventListener('click', handleCellButtonClick);
        container.appendChild(cellButton);
      });
    });
  };

  const renderMessage = (text) => {
    const message = document.getElementById('message');
    message.textContent = text;
  };

  const renderGameOverBoard = () => {
    container.childNodes.forEach((cell) => {
      cell.removeEventListener('click', handleCellButtonClick);
      cell.style.cursor = 'default';
    });
  };

  return { playerNames, renderCells, renderMessage, renderGameOverBoard };
})();
