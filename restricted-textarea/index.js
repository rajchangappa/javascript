console.log("--- connected ---");

const current_counter_element = document.getElementById("current-count");
const text_counter = document.getElementById("text-counter");
const max_count_element = document.getElementById("max-count");
const textarea_element = document.getElementById("textarea");

const max_count = 20;

max_count_element.textContent = max_count;
current_counter_element.textContent = 0;

textarea_element.addEventListener("input", (event) => {
  const character_count = Array.from(event.target.value).length;
  current_counter_element.textContent = character_count;

  const is_over_limit = character_count > max_count;
  textarea_element.classList.toggle("active", is_over_limit);
  text_counter.classList.toggle("active", is_over_limit);
});
