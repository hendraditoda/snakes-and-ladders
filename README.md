# Snakes and Ladders

A single-player React game built with Vite. Enter a move from 1 to 6 and try to finish exactly on square 100.

## AI assistance disclosure

I used ChatGPT for requirements analysis and code examples, and Codex as a coding agent to implement substantial parts of the game. I directed the work in stages and proposed the bounce-back rule described below.

| Stage | How I used AI |
| --- | --- |
| Requirements review | I asked AI to compare the assignment with the existing project, identify missing features and flag rules the brief left open. |
| Game logic and tests | AI drafted the movement, validation and position-label functions in [gameLogic.js](src/utils/gameLogic.js) and the Vitest cases in [gameLogic.test.js](src/utils/gameLogic.test.js). Codex then implemented my bounce-back decision and updated the tests. |
| Board and controls | Codex implemented [Board](src/components/Board.jsx), [Square](src/components/Square.jsx), [MoveControl](src/components/MoveControl.jsx), the React state and win/replay flow in [App.jsx](src/App.jsx), and the [styling](src/App.css). |
| Verification and documentation | Codex ran unit tests, lint and a production build, checked the rendered board, simulated form submissions and helped write this README. The automated browser check could not connect, so the simulation did not verify real browser interaction. |

## My decision on moves beyond 100

The brief did not specify what happens when a move goes past 100. AI initially suggested leaving the pawn in place. I proposed counting every step and reversing direction at 100 so that the player must finish there exactly.

**My example was a move of 5 from square 98.** Two steps reach 100 and the remaining three take the pawn back to 97.

```text
Start     Step 1    Step 2    Step 3    Step 4    Step 5
  98   →    99   →   100   →    99   →    98   →    97
```

The pawn passes square 99 twice. Its snake only applies if the last step lands there.

| Steps from 98 | Landing square | Final position | Outcome |
| --- | --- | --- | --- |
| 1 | 99 | 80 | Snake |
| 2 | 100 | 100 | Win |
| 3 | 99 | 80 | Bounce, then snake |
| 4 | 98 | 98 | Bounce back to the starting square of this turn |
| 5 | 97 | 97 | Bounce |
| 6 | 96 | 96 | Bounce |

## Game flow

1. **Start.** The pawn starts on square 1. The 10 × 10 board alternates direction each row, from 1 at the bottom left to 100 at the top left. Each snake shows its destination in red and each ladder in green.
2. **Enter a move.** Type a whole number from 1 to 6 and click **Move** or press **Enter**. Empty input, letters, decimals, negative numbers, zero and values above 6 show an error. The pawn stays in place until the player submits a valid move.
3. **Count the steps.** Move forward from the current square. If steps remain at 100, count them backward. The next turn starts forward again.
4. **Resolve the landing square.** Apply the snake or ladder at that square once. For example, moving 6 from 1 lands on 7 and takes the pawn to 14. The board highlights 14.
5. **Display the final position.** Combine every matching label in the order listed in [game.js](src/constants/game.js). If none match, show the square number. The label affects only the display. The next move uses the numeric position.
6. **Finish or continue.** Ending a turn on 100 displays **You win!** and replaces the move form with **Play again**, which resets the pawn to 1. Otherwise the player can enter another move.

| Divisor | 3 | 4 | 5 | 7 | 9 |
| --- | --- | --- | --- | --- | --- |
| Label | foo | baz | bar | jazz | huzz |

For example, 14 displays `jazz`, 9 displays `foohuzz`, 80 displays `bazbar` and 97 displays `97`.

## Run locally

With Node.js and npm installed, run these commands from the project directory.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm test` for the game logic tests, `npm run lint` for ESLint and `npm run build` for a production build.

To try the bounce-back example from a new game, enter `6, 1, 2, 6, 6, 2` one move at a time. The pawn will reach 98. Enter `5` to land on 97, then `3` to win.
