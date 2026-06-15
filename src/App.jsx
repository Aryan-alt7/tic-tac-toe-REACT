
import { useState } from 'react'
import './App.css'

const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function App() {


  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const handleClick = (index) => {
    if (winner) return;
    if (board[index]) return;
    const newBoard = [...board];
    newBoard[index] = isXTurn ? "⚔️" : "⭕";
    const gameWinner = checkWinner(newBoard);
    setBoard(newBoard);

    if (gameWinner) {
      setWinner(`${gameWinner} wins!!!`);
      return;
    }

    setIsXTurn(!isXTurn);
  }

  const checkWinner = (board) => {
    for (const pattern of winningPatterns) {
      const [a, b, c] = pattern;

      if (
        board[a] &&
        board[a] === board[b] &&
        board[b] === board[c]
      ) {
        return board[a];
      }
    }
    return null;
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
  }

  return (
    <>
      <h1>TIC-TAC-TOE</h1>

      <button className="reset"
              onClick={() => resetGame()}>
                RESET GAME
      </button>


      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            className='square'
            onClick={() => handleClick(index)}
          >
            {value}
          </button>
        ))}
      </div>
      <h2>
        {winner ? winner : `Turn: ${isXTurn ? "⚔️" : "⭕"}`}
      </h2>
    </>
  )
}

export default App
