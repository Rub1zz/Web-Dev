// Movie data written as a JSON string.
// JSON.parse turns it into an array of objects we can loop over.
const movieJSON = `[
  { "id": 1,  "title": "Inception",           "year": 2010, "genre": "Sci-Fi" },
  { "id": 2,  "title": "The Dark Knight",     "year": 2008, "genre": "Action" },
  { "id": 3,  "title": "Toy Story",           "year": 1995, "genre": "Animation" },
  { "id": 4,  "title": "Spirited Away",       "year": 2001, "genre": "Animation" },
  { "id": 5,  "title": "Jaws",                "year": 1975, "genre": "Thriller" },
  { "id": 6,  "title": "Get Out",             "year": 2017, "genre": "Horror" },
  { "id": 7,  "title": "The Princess Bride",  "year": 1987, "genre": "Comedy" },
  { "id": 8,  "title": "Interstellar",        "year": 2014, "genre": "Sci-Fi" },
  { "id": 9,  "title": "Back to the Future",  "year": 1985, "genre": "Sci-Fi" },
  { "id": 10, "title": "Mad Max: Fury Road",  "year": 2015, "genre": "Action" },
  { "id": 11, "title": "Superbad",            "year": 2007, "genre": "Comedy" },
  { "id": 12, "title": "The Shining",         "year": 1980, "genre": "Horror" },
  { "id": 13, "title": "Full Metal Jacket",   "year": 1987, "genre": "War" },
  { "id": 14, "title": "Citizen Kane",        "year": 1941, "genre": "Drama" },
  { "id": 15, "title": "Casablanca",          "year": 1942, "genre": "Romance" },
  { "id": 16, "title": "The Prestige",        "year": 2006, "genre": "Thriller" },
  { "id": 17, "title": "The Emoji Movie",     "year": 2017, "genre": "Animation" }
]`;

const MOVIES = JSON.parse(movieJSON);
