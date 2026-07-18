// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import Board from "./components/Board/Board";
import "./App.css";

const App = () => {
  const [scoreX, setScoreX] = useState(0);
  const [scoreO, setScoreO] = useState(0);
  const [scoreTie, setScoreTie] = useState(0);
  const [border, setBorder] = useState(true);

  const [board, setBoard] = useState(Array(9).fill(null));
  const [playerTurn, setPlayerTurn] = useState(true); // true for "X", false for "O"
  const [winner, setWinner] = useState(null);

  const handleClick = (boxId) => {
    // Check if the box is already filled or the game is over
    if (board[boxId] || winner) {
      return;
    }

    const updatedBoard = board.map((value, id) => {
      if (id === boxId) return playerTurn ? "X" : "O";
      setBorder(!border); // Assign "X" or "O"

      return value;
    });

    setBoard(updatedBoard);
    setPlayerTurn(!playerTurn); // Switch turn
    setBorder(!border); // Update border state here
  };

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a]; // Return the winner ("X" or "O")
      }
    }
    return null; // No winner yet
  };

  // Effect to calculate winner whenever the board changes

  useEffect(() => {
    const currentWinner = calculateWinner(board);
    if (currentWinner) {
      setWinner(currentWinner);
      if (currentWinner === "X") {
        setScoreX((prevScore) => prevScore + 1);
      } else if (currentWinner === "O") {
        setScoreO((prevScore) => prevScore + 1);
      }
      // Reset board for a new game after a winner
      // setBoard(Array(9).fill(null));
    } else if (!board.includes(null)) {
      // If the board is full and there's no winner, it's a tie
      setScoreTie((prevScore) => prevScore + 1);
      // Reset board for a new game
      // setBoard(Array(9).fill(null));
    }
  }, [board]);

  // Reset game state after a winner is declared
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setPlayerTurn(true); // Reset to player X's turn
  };

  const restartGame = () => {
    resetGame();
    setScoreX(0);
    setScoreO(0);
    setScoreTie(0); // Reset tie score
  };

  return (
    <div className="App">
      <div className="score-row">
      
          <div className={`scoreX col ${border ? "border-X" : ""}`}>
          
            <p >
              X- {scoreX}
            </p>
          </div>
          <div className={`scoreO col ${border ? "" : "border-O"}`}>
            <p>
              O- {scoreO}
            </p>
          </div>
          <div className="col tie">
            <p>Tie- {scoreTie}</p>
          </div>
        
      </div>
      <Board board={board} onClick={handleClick} />
      <div className="btn resetBtns">
        <button onClick={resetGame}>Play Again</button>
        <button onClick={restartGame}>Restart Game</button>
      </div>
      {winner && <h2>Winner is: {winner}</h2>}
    </div>
  );
};

export default App;
