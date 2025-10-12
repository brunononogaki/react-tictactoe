import { useState } from "react";

export default function Player({
  playerName,
  playerSymbol,
  isActive,
  onChangeName,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerNewName, setPlayerNewName] = useState(playerName);

  function handleEdit() {
    // if (isEditing) {
    //   setIsEditing(false);
    // } else {
    //   setIsEditing(true);
    // }
    //
    // setIsEditing(!isEditing); -> the state change is scheduled for the future, it is not ideal to do this way
    //
    // Best practice (update state based on old state value)
    setIsEditing((editing) => !editing);
    if (isEditing) {
      onChangeName(playerSymbol, playerNewName);
    }
  }

  function handleChange(event) {
    setPlayerNewName(event.target.value);
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        <span className="player-name">
          {isEditing ? (
            <input
              type="text"
              name="nameEdit"
              value={playerNewName}
              onChange={handleChange}
            />
          ) : (
            playerNewName
          )}
        </span>
        <span className="player-symbol">{playerSymbol}</span>
      </span>
      <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
