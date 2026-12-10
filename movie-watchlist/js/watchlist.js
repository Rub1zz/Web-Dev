// ===== Watchlist page: form validation + show/edit the saved list =====

const form = document.getElementById("add-form");
const titleInput = document.getElementById("title");
const yearInput = document.getElementById("year");
const genreInput = document.getElementById("genre");
const formMessage = document.getElementById("form-message");
const listElement = document.getElementById("watchlist");
const listCount = document.getElementById("list-count");

// Show an error message under one field
function showError(input, errorId, message) {
  document.getElementById(errorId).textContent = message;
  if (message) {
    input.classList.add("invalid");
    input.setAttribute("aria-invalid", "true"); // screen readers announce the field as invalid
  } else {
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
  }
}

// Check every field. Returns true only if all of them are valid.
function validateForm() {
  let valid = true;
  const title = titleInput.value.trim();
  const year = Number(yearInput.value);
  const thisYear = new Date().getFullYear();

  // Title: required, and can't already be on the list
  if (title === "") {
    showError(titleInput, "title-error", "Please enter a title.");
    valid = false;
  } else if (isOnWatchlist(title)) {
    showError(titleInput, "title-error", "That movie is already on your list.");
    valid = false;
  } else {
    showError(titleInput, "title-error", "");
  }

  // Year: required, must be between the first movie (1888) and next year
  if (yearInput.value === "") {
    showError(yearInput, "year-error", "Please enter a year.");
    valid = false;
  } else if (year < 1888 || year > thisYear + 1) {
    showError(yearInput, "year-error", "Year must be between 1888 and " + (thisYear + 1) + ".");
    valid = false;
  } else {
    showError(yearInput, "year-error", "");
  }

  // Genre: must pick one
  if (genreInput.value === "") {
    showError(genreInput, "genre-error", "Please pick a genre.");
    valid = false;
  } else {
    showError(genreInput, "genre-error", "");
  }

  return valid;
}

// Handle the form being submitted
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  if (validateForm()) {
    addToWatchlist(titleInput.value.trim(), Number(yearInput.value), genreInput.value);
    formMessage.textContent = titleInput.value.trim() + " was added!";
    form.reset();
    renderWatchlist();
  } else {
    formMessage.textContent = "";
    // Move keyboard focus to the first field with a problem
    const firstBad = form.querySelector(".invalid");
    if (firstBad) {
      firstBad.focus();
    }
  }
});

// Flip a movie between watched and not watched
function toggleWatched(index) {
  const list = getWatchlist();
  list[index].watched = !list[index].watched;
  saveWatchlist(list);
  renderWatchlist();
}

// Remove a movie from the list
function removeMovie(index) {
  const list = getWatchlist();
  list.splice(index, 1);
  saveWatchlist(list);
  renderWatchlist();
}

// Draw the whole watchlist on the page
function renderWatchlist() {
  const list = getWatchlist();
  listElement.innerHTML = ""; // clear the old list

  if (list.length === 0) {
    listCount.textContent = "Your watchlist is empty. Add a movie or browse some!";
    return;
  }

  listCount.textContent = "You have " + list.length + " movie(s) on your list.";

  list.forEach(function (movie, index) {
    const item = document.createElement("li");
    if (movie.watched) {
      item.classList.add("watched");
    }

    const text = document.createElement("div");
    text.innerHTML =
      '<strong class="movie-title"></strong><br>' +
      movie.year + ' <span class="tag">' + movie.genre + "</span>";
    // Use textContent for the title so typed-in text is shown safely
    text.querySelector(".movie-title").textContent = movie.title;

    const actions = document.createElement("div");
    actions.className = "actions";

    const watchedButton = document.createElement("button");
    watchedButton.textContent = movie.watched ? "Unwatch" : "Mark watched";
    watchedButton.addEventListener("click", function () {
      toggleWatched(index);
    });

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "secondary";
    removeButton.addEventListener("click", function () {
      removeMovie(index);
    });

    actions.appendChild(watchedButton);
    actions.appendChild(removeButton);
    item.appendChild(text);
    item.appendChild(actions);
    listElement.appendChild(item);
  });
}

renderWatchlist();
