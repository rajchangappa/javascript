const selection_element = document.getElementById("language-selection");
const results_element = document.getElementById("result-container");

let selected_language = null;
let last_repository_index = -1;

selection_element.addEventListener("change", (event) => {
  selected_language = event.target.value;
  fetchGithubRepository(selected_language);
});

// Fetch repositories for the selected language.
async function fetchGithubRepository(language) {
  renderState("loading");

  try {
    const url =
      "https://api.github.com/search/repositories" +
      `?q=language:${language}&sort=stars&order=desc&per_page=100`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`GitHub request failed: ${response.status}`);
    }

    const data = await response.json();

    if (!data.items?.length) {
      renderState("empty");
      return;
    }

    renderState("success", data.items);
  } catch (error) {
    renderState("error");
  }
}

// Render the loading, empty, error, or success state.
function renderState(state, repositories) {
  results_element.replaceChildren();
  results_element.className = "result-container";

  switch (state) {
    case "loading":
      results_element.classList.add("loading");
      results_element.textContent = "Loading, please wait...";
      break;

    case "empty":
      results_element.classList.add("empty");
      results_element.textContent = "No repositories found";
      break;

    case "error": {
      results_element.classList.add("error");

      const message = document.createElement("p");
      message.textContent = "Error fetching repositories";

      const retryButton = document.createElement("button");
      retryButton.type = "button";
      retryButton.textContent = "Click to retry";
      retryButton.addEventListener("click", () => {
        fetchGithubRepository(selected_language);
      });

      results_element.append(message, retryButton);
      break;
    }

    case "success":
      results_element.classList.add("success");
      renderRepository(repositories);
      break;

    default:
      results_element.classList.add("empty");
      results_element.textContent = "Please select a language";
  }
}

// Select a repository that is different from the previous result.
function getRandomRepository(repositories) {
  if (repositories.length === 1) {
    last_repository_index = 0;
    return repositories[0];
  }

  let index;
  do {
    index = Math.floor(Math.random() * repositories.length);
  } while (index === last_repository_index);

  last_repository_index = index;
  return repositories[index];
}

// Create and display the repository card and refresh button.
function renderRepository(repositories) {
  const item = getRandomRepository(repositories);

  const repositoryCard = document.createElement("article");
  repositoryCard.className = "repository-card";

  const title = document.createElement("h2");
  title.textContent = item.name;

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = item.description ?? "No description available.";

  const details = document.createElement("div");
  details.className = "repository-details";

  const language = document.createElement("span");
  language.innerHTML = `<span class="language-dot"></span>${item.language ?? "Unknown"}`;

  const stars = document.createElement("span");
  stars.textContent = `★ ${item.stargazers_count ?? 0}`;

  const forks = document.createElement("span");
  forks.textContent = `⑂ ${item.forks_count ?? 0}`;

  const issues = document.createElement("span");
  issues.textContent = `◷ ${item.open_issues_count ?? 0}`;

  details.append(language, stars, forks, issues);
  repositoryCard.append(title, description, details);

  const refreshButton = document.createElement("button");
  refreshButton.className = "refresh-button";
  refreshButton.type = "button";
  refreshButton.textContent = "Refresh";
  refreshButton.addEventListener("click", () => {
    fetchGithubRepository(selected_language);
  });

  results_element.append(repositoryCard, refreshButton);
}

renderState("idle");
