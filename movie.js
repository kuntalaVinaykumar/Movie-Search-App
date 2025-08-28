
const API_KEY = "9085f506";

window.onload = function () {
  const imdbID = localStorage.getItem("selectedMovie");
  if (imdbID) {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`)
      .then(res => res.json())
      .then(movie => {
        const movieDetails = document.getElementById("movieDetails");
        movieDetails.innerHTML = `
          <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200'}" alt="${movie.Title}">
          <h2>${movie.Title}</h2>
          <p><strong>Year:</strong> ${movie.Year}</p>
          <p><strong>Genre:</strong> ${movie.Genre}</p>
          <p><strong>Plot:</strong> ${movie.Plot}</p>
          <p><strong>Actors:</strong> ${movie.Actors}</p>
          <p><strong>IMDB Rating:</strong> ⭐ ${movie.imdbRating}</p>
        `;
      });
  }
};

function goBack() {
  window.location.href = "index.html";
}

function addToWishlist() {
  const imdbID = localStorage.getItem("selectedMovie");
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (!wishlist.includes(imdbID)) {
    wishlist.push(imdbID);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert("Movie added to wishlist ❤️");
  } else {
    alert("Movie already in wishlist!");
  }
}
