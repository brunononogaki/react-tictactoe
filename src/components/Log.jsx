export default function Log({ gameTurns, playerNames}) {
  return (
    <ol id="log">
      {gameTurns.map((el) => (
        <li key={`${el.square.row}_${el.square.col}`}>
          {playerNames[el.player]} ({el.player}) was marked on {el.square.row} x {el.square.col}
        </li>
      ))}
    </ol>
  );
}
