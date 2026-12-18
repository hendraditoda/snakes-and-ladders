export default function Square({ number, destination, isCurrent }) {
  const isLadder = destination > number;

  return (
    <div className="square" aria-current={isCurrent ? "step" : undefined}>
      <span>{number}</span>
      {destination != null && (
        <strong className={isLadder ? "ladder" : "snake"}>
          {isLadder ? "↑" : "↓"}{destination}
        </strong>
      )}
      {isCurrent && <span className="pawn" role="img" aria-label="Player" />}
    </div>
  );
}
