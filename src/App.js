import React, { useState, useEffect } from 'react';

export default function App() {
  const [N, setN] = useState(3);
  const [board, setBoard] = useState(Array(N * N).fill(null));
  const [rows, setRows] = useState(Array(N).fill(0));
  const [cols, setCol] = useState(Array(N).fill(0));
  const [diagonal, setDiagonal] = useState(0);
  const [antiDiagonal, setAntiDiagonal] = useState(0);
  const [winner, setWinner] = useState(null);
  const [xIsNext, setXIsNext] = useState(true);

  const currentPlayer = xIsNext ? 1 : -1;
  const currentSymbol = xIsNext ? 'X' : 'O';

  useEffect(() => {
    setBoard(Array(N * N).fill(null));
    setRows(Array(N).fill(0));
    setCol(Array(N).fill(0));
    setDiagonal(0);
    setAntiDiagonal(0);
    setWinner(null);
  }, [N]);

  const handleClick = (index) => () => {
    if (board[index]) return;
    const newBoard = [...board];
    newBoard[index] = currentSymbol;
    setBoard(newBoard);
    setXIsNext((prev) => !prev);

    const row = Math.floor(index / N);
    const col = index % N;
    const newRows = [...rows];
    const newCols = [...cols];

    newRows[row] += currentPlayer;
    newCols[col] += currentPlayer;
    let newDiag = diagonal;
    let newAntiDiag = antiDiagonal;

    if (row === col) newDiag += currentPlayer;
    if (row + col === N - 1) newAntiDiag += currentPlayer;


    setRows(newRows);
    setCol(newCols);
    setDiagonal(newDiag);
    setAntiDiagonal(newAntiDiag);
    if (
      Math.abs(newRows[row]) === N ||
      Math.abs(newCols[col]) === N ||
      Math.abs(newDiag) === N ||  Math.abs(newAntiDiag) === N
    ) {
      setWinner(currentSymbol);
    }
  };

  return (
    <div>
      <div>
        <div>
          <label>Tic Tac Toe</label>
          <input
            onChange={(event) => {
              setN(parseInt(event.target.value));
            }}
            min={3}
            type="number"
            value={N}
            placeholder="enter matrix"
          />
        </div>
        <div class="boardLabel">Board</div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${N}, 80px)`,
            gap: '0px',
            padding: '50px',
          }}
        >
          {board.map((board, index) => (
            <button key={index} onClick={handleClick(index)} class="board">
              {board}
            </button>
          ))}
          <span>Winner : {winner} </span>
        </div>
      </div>
    </div>
  );
}
