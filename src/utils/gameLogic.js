import {
  MAX_MOVE,
  MIN_MOVE,
  POSITION_RULES,
  SNAKES_LADDERS,
  totalCells,
} from "../constants/game";

export function getNextPosition(currentPosition, steps) {
  if (
    !Number.isInteger(currentPosition) ||
    currentPosition < 1 ||
    currentPosition > totalCells
  ) {
    throw new RangeError(`Posisi harus antara 1 dan ${totalCells}.`);
  }

  if (!Number.isInteger(steps) || steps < MIN_MOVE || steps > MAX_MOVE) {
    throw new RangeError(
      `Langkah harus bilangan bulat antara ${MIN_MOVE} dan ${MAX_MOVE}.`,
    );
  }

  if (currentPosition === totalCells) {
    return currentPosition;
  }

  let nextPosition = currentPosition + steps;
  if (nextPosition > totalCells) {
    const remainingSteps = nextPosition - totalCells;
    nextPosition = totalCells - remainingSteps;
  }

  const transition = SNAKES_LADDERS.find(([from]) => from === nextPosition);

  return transition ? transition[1] : nextPosition;
}

export function getPositionLabel(position) {
  const label = POSITION_RULES.filter(([divisor]) => position % divisor === 0)
    .map(([, text]) => text)
    .join("");

  return label || String(position);
}
