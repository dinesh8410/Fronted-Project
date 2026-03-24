const searchBarContainer = document.querySelector('.search-bar-container');
const searchInput = document.querySelector('.search-input');
const searchIcon = document.querySelector('.search-icon');
const micIcon = document.querySelector('.mic-icon');

// Add click event on container
searchBarContainer.addEventListener('click', (e) => {
    // Only toggle active if click was directly on the container and search icon
    if (e.target === searchBarContainer || e.target === searchIcon) {
        searchBarContainer.classList.toggle('active');
    }
});
