export default function Log({ gameTurns }) {
  return (
    <ol id="log">
      {gameTurns.map((el) => (
        <li key={`${el.square.row}_${el.square.col}`}>
          {el.player} was marked on {el.square.row} x {el.square.col}
        </li>
      ))}
    </ol>
  );
}
