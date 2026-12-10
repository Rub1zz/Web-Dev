// ===== Bonus: external API (TVmaze) =====
// TVmaze is free and needs no API key. It returns JSON.
// Example: https://api.tvmaze.com/search/shows?q=office

const onlineForm = document.getElementById("online-form");
const onlineInput = document.getElementById("online-search");
const onlineMessage = document.getElementById("online-message");
const onlineGrid = document.getElementById("online-grid");

// Turn one show from the API into a card
function createShowCard(show) {
  // Some shows are missing a premiere date or genres, so use fallbacks
  const year = show.premiered ? Number(show.premiered.slice(0, 4)) : "Unknown";
  const genre = show.genres.length > 0 ? show.genres[0] : "Other";

  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = show.name;

  const info = document.createElement("p");
  info.textContent = year + " · " + genre + " · TV show";

  const button = document.createElement("button");
  if (isOnWatchlist(show.name)) {
    button.textContent = "On your list ✓";
    button.disabled = true;
  } else {
    button.textContent = "Add to watchlist";
  }

  button.addEventListener("click", function () {
    addToWatchlist(show.name, year, genre);
    button.textContent = "On your list ✓";
    button.disabled = true;
    onlineMessage.textContent = show.name + " was added to your watchlist!";
  });

  card.appendChild(title);
  card.appendChild(info);
  card.appendChild(button);
  return card;
}

// Ask the API for shows that match the search text
async function searchShows(query) {
  onlineMessage.textContent = "Searching...";
  onlineGrid.innerHTML = "";

  try {
    const url = "https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(query);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Bad response: " + response.status);
    }

    const results = await response.json(); // array of { score, show }

    if (results.length === 0) {
      onlineMessage.textContent = "No shows found for \"" + query + "\".";
      return;
    }

    // Show up to 6 results
    for (let i = 0; i < results.length && i < 6; i++) {
      onlineGrid.appendChild(createShowCard(results[i].show));
    }
    onlineMessage.textContent = "Showing " + Math.min(results.length, 6) + " result(s).";
  } catch (error) {
    // Runs if there's no internet or the API is down
    onlineMessage.textContent = "Couldn't reach TVmaze. Check your connection and try again.";
    console.log(error);
  }
}

// Validate the search box, then call the API
onlineForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const query = onlineInput.value.trim();

  if (query.length < 2) {
    onlineMessage.textContent = "Please type at least 2 letters.";
    onlineInput.focus();
    return;
  }

  searchShows(query);
});
