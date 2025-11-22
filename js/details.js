window.onload = function () {
    let meal = JSON.parse(localStorage.getItem("mealDetails"));

    document.querySelector("img").src = meal.strMealThumb;
    document.querySelector("h2").textContent = meal.strMeal;

    document.querySelector(".col-md-9 p").textContent = meal.strInstructions;

    document.querySelectorAll(".fw-bold")[0].textContent = "Area: " + meal.strArea;
    document.querySelectorAll(".fw-bold")[1].textContent = "Category: " + meal.strCategory;

    let list = document.querySelector(".buttonn");
    let yyy = document.querySelector(".yyy");

    list.innerHTML = "";
    yyy.innerHTML = "";

    // Ingredients
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            list.innerHTML += `
                <button class="btn m-1 btn-info">
                    ${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}
                </button>
            `;
        }
    }

    // Tags + Links (مرة واحدة فقط)
    yyy.innerHTML = `
        <p class="text-white">Tags: ${meal.strTags || "No Tags"}</p>

        <button class="btn btn-success m-1">
            <a class="text-white text-decoration-none" href="${meal.strSource}" target="_blank">Source</a>
        </button>

        <button class="btn btn-danger m-1">
            <a class="text-white text-decoration-none" href="${meal.strYoutube}" target="_blank">YouTube</a>
        </button>
    `;
};
