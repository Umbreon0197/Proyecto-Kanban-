// Capturar elementos del formulario
const recipeForm = document.getElementById("recipeForm");
const recipeName = document.getElementById("recipeName");
const recipeDescription = document.getElementById("recipeDescription");
const recipeContainer = document.getElementById("recipeContainer");

// Cargar recetas guardadas
let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

function renderRecipes() {
  recipeContainer.innerHTML = "";
  recipes.forEach((recipe, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span><strong>${recipe.name}</strong>: ${recipe.description}</span>
      <button onclick="deleteRecipe(${index})">Eliminar</button>
    `;
    recipeContainer.appendChild(li);
  });
}

function deleteRecipe(index) {
  recipes.splice(index, 1);
  localStorage.setItem("recipes", JSON.stringify(recipes));
  renderRecipes();
}

// Evento para añadir receta
recipeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newRecipe = {
    name: recipeName.value.trim(),
    description: recipeDescription.value.trim(),
  };
  if (newRecipe.name && newRecipe.description) {
    recipes.push(newRecipe);
    localStorage.setItem("recipes", JSON.stringify(recipes));
    renderRecipes();
    recipeForm.reset();
  }
});

// Mostrar recetas guardadas al cargar
renderRecipes();