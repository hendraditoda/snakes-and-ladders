import { useState } from "react";
import Board from "./components/Board";
import MoveControl from "./components/MoveControl";
import { totalCells } from "./constants/game";
import { getNextPosition, getPositionLabel } from "./utils/gameLogic";
import "./App.css";

function App() {
  const [currentPosition, setCurrentPosition] = useState(1);
  const hasWon = currentPosition === totalCells;

  function handleMove(steps) {
    setCurrentPosition((position) => getNextPosition(position, steps));
  }

  return (
    <main>
      <h1>Snakes and Ladders</h1>
      <Board currentPosition={currentPosition} />
      <p aria-live="polite">
        Position: {getPositionLabel(currentPosition)}
        {hasWon && <strong> — You win!</strong>}
      </p>
      {hasWon ? (
        <button onClick={() => setCurrentPosition(1)}>Play again</button>
      ) : (
        <MoveControl onMove={handleMove} />
      )}
    </main>
  );
}

export default App;
