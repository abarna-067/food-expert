function addIngredientRow() {
    const list = document.getElementById("ingredient-list");
    const row = document.createElement("div");
    row.className = "ingredient-row";

    row.innerHTML = `
        <input type="text" placeholder="Ingredient name">
        <button class="remove-btn" onclick="this.parentElement.remove()">✖</button>
    `;
    list.appendChild(row);
}

function getRecommendations() {
    const inputs = document.querySelectorAll(".ingredient-row input");
    const ingredients = [];

    inputs.forEach(input => {
        if (input.value.trim()) {
            ingredients.push(input.value.trim().toLowerCase());
        }
    });

    fetch('/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'ingredients[]': ingredients })
    })
    .then(res => res.json())
    .then(data => {
        const resultsDiv = document.getElementById("results");
        resultsDiv.innerHTML = "";
        document.getElementById("recipe-details").innerHTML = "";

        if (data.length === 0) {
            resultsDiv.innerHTML = "<p>No matching recipes found.</p>";
        } else {
            resultsDiv.innerHTML = "<p><strong>Recommended Recipes:</strong></p>";
            data.forEach(recipe => {
                const div = document.createElement("div");
                div.className = "recipe";
                div.innerHTML = `🍲 <strong>${recipe.title}</strong>`;
                div.onclick = () => getRecipeDetails(recipe.id);
                resultsDiv.appendChild(div);
            });
        }
    });
}

function getRecipeDetails(recipeId) {
    fetch(`/recipe/${recipeId}`)
        .then(res => res.json())
        .then(data => {
            const detailsDiv = document.getElementById("recipe-details");
            detailsDiv.innerHTML = `
                <h2>${data.title}</h2>
                <img src="${data.image}" alt="${data.title}">
                <p>${data.summary}</p>
                <h3>Instructions:</h3>
                <p>${data.instructions}</p>
            `;
        });
}

function clearAll() {
    document.getElementById("ingredient-list").innerHTML = "";
    document.getElementById("results").innerHTML = "";
    document.getElementById("recipe-details").innerHTML = "";
}
