import { gameControl } from "./gameControl.js";

const gameboard_element = document.getElementById("game-board");

function generateBoard() {
  let board = Array(9).fill("");

  for (let i = 0; i < board.length; i++) {
    const box_element = document.createElement("div");
    box_element.classList.add("box-element");
    box_element.dataset.index = i;

    gameboard_element.append(box_element);

    box_element.addEventListener("click", (e) => {
      const index = Number(e.currentTarget.dataset.index);
      gameControl(index);
    });
  }
  return [...board];
}

console.log(generateBoard());
