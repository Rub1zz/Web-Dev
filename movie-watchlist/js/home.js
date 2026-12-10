// ===== Home page: show watchlist stats =====

function showStats() {
  const list = getWatchlist();
  let watchedCount = 0;

  // Count how many movies are marked as watched
  for (const movie of list) {
    if (movie.watched) {
      watchedCount++;
    }
  }

  document.getElementById("stat-total").textContent = list.length;
  document.getElementById("stat-watched").textContent = watchedCount;
  document.getElementById("stat-towatch").textContent = list.length - watchedCount;
}

showStats();
