// ===================================
// FAVORITES PAGE
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const favoritesContainer = document.getElementById("favorites-container");

    if (!favoritesContainer) return;

    const favorites = JSON.parse(
        localStorage.getItem("miredianFavorites") || "[]"
    );

    if (favorites.length === 0) {
        favoritesContainer.innerHTML = `
            <section class="text-center py-5 bg-light rounded-4">
                <h2 class="display-1">♡</h2>
                <h3 class="fw-semibold">Your Favorites Await!</h3>
                <p class="text-muted mb-0">
                    Save your favorite destinations while exploring.
                    Your saved places will appear here.
                </p>
            </section>
        `;
        return;
    }

    favoritesContainer.innerHTML = favorites.map(destination => `
        <div class="col-md-4 mb-4">
            <div class="card h-100 shadow-sm">
                <img src="${destination.image}"
                    class="card-img-top"
                    alt="${destination.name}"
                    style="height: 200px; object-fit: cover;">

                <div class="card-body">
                    <h5 class="card-title">${destination.name}</h5>
                    <p class="card-text">${destination.description || ""}</p>
                </div>
            </div>
        </div>
    `).join("");

});