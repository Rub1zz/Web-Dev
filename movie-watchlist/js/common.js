// ===== Code shared by every page =====

// ----- Watchlist storage (localStorage + JSON) -----
const STORAGE_KEY = "watchlist";

// My starting watchlist, used the very first time someone visits the site
const STARTER_WATCHLIST = [
  { title: "Full Metal Jacket", year: 1987, genre: "War",       watched: false },
  { title: "Citizen Kane",      year: 1941, genre: "Drama",     watched: false },
  { title: "Casablanca",        year: 1942, genre: "Romance",   watched: false },
  { title: "The Prestige",      year: 2006, genre: "Thriller",  watched: false },
  { title: "The Emoji Movie",   year: 2017, genre: "Animation", watched: false }
];

// Get the saved watchlist. On a first visit (nothing saved yet),
// save and return the starter list instead.
function getWatchlist() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  saveWatchlist(STARTER_WATCHLIST);
  return STARTER_WATCHLIST.slice(); // return a copy
}

// Save the watchlist array as a JSON string
function saveWatchlist(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// Check if a title is already on the list (ignores upper/lower case)
function isOnWatchlist(title) {
  const list = getWatchlist();
  for (let i = 0; i < list.length; i++) {
    if (list[i].title.toLowerCase() === title.toLowerCase()) {
      return true;
    }
  }
  return false;
}

// Add a movie object to the watchlist
function addToWatchlist(title, year, genre) {
  const list = getWatchlist();
  list.push({
    title: title,
    year: year,
    genre: genre,
    watched: false
  });
  saveWatchlist(list);
}

// ----- Light / dark theme toggle -----
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "Light mode";
    themeButton.setAttribute("aria-pressed", "true"); // tells screen readers it's on
  } else {
    document.body.classList.remove("dark");
    themeButton.textContent = "Dark mode";
    themeButton.setAttribute("aria-pressed", "false");
  }
}

// Use the saved theme when the page loads
applyTheme(localStorage.getItem("theme") || "light");

// Switch themes when the button is clicked, and remember the choice
themeButton.addEventListener("click", function () {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
});
