import { useState } from "react";
import { MIN_MOVE, MAX_MOVE } from "../constants/game";

export default function MoveControl({ onMove }) {
  const [invalid, setInvalid] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const input = event.currentTarget.elements.steps;
    const value = input.value.trim();
    const steps = Number(value);

    if (!/^\d+$/.test(value) || steps < MIN_MOVE || steps > MAX_MOVE) {
      setInvalid(true);
      input.focus();
      return;
    }

    event.currentTarget.reset();
    input.focus();
    onMove(steps);
  }

  return (
    <form className="move-control" onSubmit={handleSubmit}>
      <label htmlFor="steps">Steps ({MIN_MOVE}–{MAX_MOVE})</label>
      <input
        id="steps"
        name="steps"
        inputMode="numeric"
        autoComplete="off"
        aria-invalid={invalid}
        aria-describedby={invalid ? "move-error" : undefined}
        onChange={() => setInvalid(false)}
      />
      <button type="submit">Move</button>
      {invalid && (
        <span id="move-error" role="alert">
          Enter a whole number from {MIN_MOVE} to {MAX_MOVE}.
        </span>
      )}
    </form>
  );
}
