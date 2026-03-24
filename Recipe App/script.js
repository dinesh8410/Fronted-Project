const API_KEY = "85aa3041941547a7b8a408297334d169";
const recipeListE1 = document.getElementById("recipe-list");

// -------- DISPLAY RECIPES --------
function displayRecipes(recipes) {
    recipeListE1.innerHTML = "";

    if (!recipes || recipes.length === 0) {
        recipeListE1.innerHTML = "<h2>No recipes found</h2>";
        return;
    }

    recipes.forEach(recipe => {
        const recipeItemE1 = document.createElement("li");
        recipeItemE1.classList.add("recipe-item");

        recipeItemE1.innerHTML = `
            <img src="${recipe.image}" alt="" class="recipe-image">

            <h2 class="recipe-title">${recipe.title}</h2>

            <p class="recipe-summary">
                ${recipe.summary 
                    ? recipe.summary.replace(/<[^>]*>?/gm, "").slice(0, 120) + "..." 
                    : "No description available"}
            </p>

            <a 
                href="https://spoonacular.com/recipes/${recipe.title.replace(/ /g, "-")}-${recipe.id}" 
                class="recipe-link" 
                target="_blank">
                View Recipe
            </a>
        `;

        recipeListE1.appendChild(recipeItemE1);
    });
}

// -------- RANDOM RECIPES (DEFAULT) --------
async function getRandomRecipes() {
    const response = await fetch(
        `https://api.spoonacular.com/recipes/random?number=6&apiKey=${API_KEY}`
    );
    const data = await response.json();
    return data.recipes;
}

// -------- SEARCH RECIPES --------
async function searchRecipes(query) {
    const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=10&addRecipeInformation=true&apiKey=${API_KEY}`
    );

    const data = await response.json();
    return data.results;
}

// -------- ON SEARCH BUTTON CLICK --------
document.getElementById("searchBtn").addEventListener("click", async () => {
    const query = document.getElementById("searchBox").value.trim();

    if (query === "") {
        alert("Please type something!");
        return;
    }

    const recipes = await searchRecipes(query);
    displayRecipes(recipes);
});

// -------- SHOW DEFAULT RANDOM RECIPES ON LOAD --------
(async function init() {
    const randomRecipes = await getRandomRecipes();
    displayRecipes(randomRecipes);
})();
