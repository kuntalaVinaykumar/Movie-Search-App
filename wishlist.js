const API_KEY = "9085f506";

// Load Wishlist Movies
async function loadWishlist() {
  const wishlistContainer = document.getElementById("wishlistContainer");
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = "<p>No movies in your wishlist yet.</p>";
    return;
  }

  wishlistContainer.innerHTML = "";
  for (let id of wishlist) {
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
      const movie = await res.json();

      wishlistContainer.innerHTML += `
        <div class="movie-card">
          <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200'}" alt="${movie.Title}">
          <h3>${movie.Title}</h3>
          <p>Year: ${movie.Year}</p>
          <p>Genre: ${movie.Genre}</p>
          <p>IMDB: ⭐ ${movie.imdbRating}</p>
          <button onclick="removeFromWishlist('${id}')">❌ Remove</button>
        </div>
      `;
    } catch (err) {
      console.error(err);
    }
  }
}

// Remove from Wishlist
function removeFromWishlist(id) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlist = wishlist.filter(movieID => movieID !== id);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  loadWishlist();
}

function goBack() {
  window.location.href = "index.html";
}

window.onload = loadWishlist;
