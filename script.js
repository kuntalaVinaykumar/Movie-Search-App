
const API_KEY = "9085f506";

// Search Movies
function searchMovies() {
  const searchInput = document.getElementById("searchInput").value.trim();
  const movieList = document.getElementById("movieList");

  if (searchInput === "") {
    movieList.innerHTML = "<p>Please enter a movie name.</p>";
    return;
  }

  fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchInput}`)
    .then(res => res.json())
    .then(data => {
      if (data.Response === "True") {
        movieList.innerHTML = "";
        data.Search.forEach(movie => {
          const movieCard = document.createElement("div");
          movieCard.classList.add("movie-card");

          movieCard.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/150'}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>Year: ${movie.Year}</p>
            <button onclick="viewDetails('${movie.imdbID}')">View Details</button>
          `;
          movieList.appendChild(movieCard);
        });
      } else {
        movieList.innerHTML = `<p>Movie not found. Try again!</p>`;
      }
    })
    .catch(err => {
      console.error(err);
      movieList.innerHTML = "<p>Something went wrong.</p>";
    });
}

// Go to Wishlist
function goToWishlist() {
  window.location.href = "wishlist.html";
}

// View Movie Details
function viewDetails(imdbID) {
  localStorage.setItem("selectedMovie", imdbID);
  window.location.href = "movie.html";
}
