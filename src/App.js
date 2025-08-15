import React, { useState } from 'react';
import './App.css';

// This component represents a single square on the board
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// This is the main Game component
export default function App() {
  // State to keep track of the board's squares
  const [squares, setSquares] = useState(Array(9).fill(null));
  // State to track whose turn it is ('X' or 'O')
  const [xIsNext, setXIsNext] = useState(true);

  // This function is called when a square is clicked
  function handleClick(i) {
    // If there's a winner or the square is already filled, do nothing
    if (calculateWinner(squares) || squares[i]) {
      return;
    }

    // Create a copy of the squares array to modify
    const nextSquares = squares.slice();
    // Set the square to 'X' or 'O' based on whose turn it is
    nextSquares[i] = xIsNext ? 'X' : 'O';

    // Update the state with the new board and switch the turn
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  // Function to restart the game by resetting state
  function restartGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  // Determine the winner and game status
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(square => square !== null);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else if (isDraw) {
    status = 'Result: Draw';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>
      <div className="game-board">
        <div className="board-row">
          <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
          <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
          <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        </div>
        <div className="board-row">
          <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
          <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
          <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        </div>
        <div className="board-row">
          <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
          <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
          <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
        </div>
      </div>
      <div className="game-info">
        <div className="status">{status}</div>
        <button onClick={restartGame} className="restart-button">Restart Game</button>
      </div>
    </div>
  );
}

// Helper function to determine the winner
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}