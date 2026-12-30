let current_player = "X";

export function gameControl(index) {
  let marker = current_player;

  console.log(index, marker);

  current_player = current_player === "X" ? "O" : "X";
}
