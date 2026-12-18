import { BOARD_SIZE, SNAKES_LADDERS, totalCells } from "../constants/game";
import Square from "./Square";

const destinations = new Map(SNAKES_LADDERS);

const squares = Array.from({ length: totalCells }, (_, index) => {
  const rowFromBottom = BOARD_SIZE - 1 - Math.floor(index / BOARD_SIZE);
  const column = index % BOARD_SIZE;
  const offset = rowFromBottom % 2 === 0 ? column : BOARD_SIZE - 1 - column;
  return rowFromBottom * BOARD_SIZE + offset + 1;
});

export default function Board({ currentPosition }) {
  return (
    <section
      className="board"
      aria-label="Game board"
      style={{ gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)` }}
    >
      {squares.map((number) => (
        <Square
          key={number}
          number={number}
          destination={destinations.get(number)}
          isCurrent={number === currentPosition}
        />
      ))}
    </section>
  );
}
