// ===== Browse page: show movies, search, filter, add to watchlist =====

const grid = document.getElementById("movie-grid");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("genre-filter");
const browseMessage = document.getElementById("browse-message");

// Build the genre dropdown from the movie data (no duplicates)
function fillGenreOptions() {
  const genres = [];
  for (const movie of MOVIES) {
    if (!genres.includes(movie.genre)) {
      genres.push(movie.genre);
    }
  }
  genres.sort();

  for (const genre of genres) {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreFilter.appendChild(option);
  }
}

// Create one movie card element
function createCard(movie) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = movie.title;

  const info = document.createElement("p");
  info.innerHTML = movie.year + ' <span class="tag">' + movie.genre + "</span>";

  const button = document.createElement("button");
  if (isOnWatchlist(movie.title)) {
    button.textContent = "On your list ✓";
    button.disabled = true;
  } else {
    button.textContent = "Add to watchlist";
  }

  // When clicked, save the movie and update the button
  button.addEventListener("click", function () {
    addToWatchlist(movie.title, movie.year, movie.genre);
    button.textContent = "On your list ✓";
    button.disabled = true;
    browseMessage.textContent = movie.title + " was added to your watchlist!";
  });

  card.appendChild(title);
  card.appendChild(info);
  card.appendChild(button);
  return card;
}

// Show only the movies that match the search text and genre
function renderMovies() {
  const searchText = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;

  grid.innerHTML = ""; // clear old cards
  let shown = 0;

  for (const movie of MOVIES) {
    const matchesSearch = movie.title.toLowerCase().includes(searchText);
    const matchesGenre = genre === "All" || movie.genre === genre;

    if (matchesSearch && matchesGenre) {
      grid.appendChild(createCard(movie));
      shown++;
    }
  }

  if (shown === 0) {
    grid.innerHTML = "<p>No movies match your search.</p>";
  }
}

// Re-render whenever the user types or picks a genre
searchInput.addEventListener("input", renderMovies);
genreFilter.addEventListener("change", renderMovies);

fillGenreOptions();
renderMovies();
