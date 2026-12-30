import { gameControl } from "./gameControl.js";

const board = Array(9).fill("");

export function generateBoard(element) {
  for (let i = 0; i < board.length; i++) {
    const box_element = document.createElement("div");
    box_element.classList.add("box-element");
    box_element.dataset.index = i;

    element.append(box_element);

    box_element.addEventListener("click", (e) => {
      const index = Number(e.currentTarget.dataset.index);
      const marker = gameControl(index, board);

      if (marker) {
        box_element.textContent = marker;
      }
    });
  }
  return [...board];
}
