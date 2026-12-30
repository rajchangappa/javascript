let current_player = "X";

export function gameControl(index, gameboard) {
  if (!Number.isInteger(index) || index < 0 || index >= gameboard.length) {
    return;
  }

  if (gameboard[index] !== "") {
    console.log("Index is not empty!");
    return;
  }

  const marker = current_player;
  gameboard[index] = marker;
  current_player = current_player === "X" ? "O" : "X";

  console.log(index, marker);
  return marker;
}
