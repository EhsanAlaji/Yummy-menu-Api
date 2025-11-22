let sideContainer = document.querySelector(".side-container");
let toggleBtn = document.getElementById("toggleBtn");
let row=document.querySelector('row');

let inputone=document.querySelector('input');
let inputtwo=document.querySelector('input-2');




if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {

        sideContainer.classList.toggle("open");

        if (sideContainer.classList.contains("open")) {
            toggleBtn.classList.replace("fa-bars", "fa-xmark");
        } else {
            toggleBtn.classList.replace("fa-xmark", "fa-bars");
        }
    });
}


// home page 
async function getData(){
    let response = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?a=Canadian");
    let data = await response.json();
    // console.log(data);
    displayData(data);
}
getData();
function displayData(data){
    let container = '';

    for (let index = 0; index < data.meals.length; index++) {
        container += `
        <div class="col-lg-3 col-sm-6 col-md-4 mt-3">
            <div class="meals-item">
                <img src="${data.meals[index].strMealThumb}" class="img-item" alt="">
                <div class="caption">
                    <p>${data.meals[index].strMeal}</p>
                </div>
            </div>
        </div>
        `;
    }

    document.getElementById("row").innerHTML = container;
}
// end home page 

function displayData(data){
    let container = '';

    for (let index = 0; index < data.meals.length; index++) {
        let meal = data.meals[index];

        container += `
        <div class="col-lg-3 col-sm-6 col-md-4 mt-3">
            <div class="meals-item meal" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" class="img-item" alt="">
                <div class="caption">
                    <p>${meal.strMeal}</p>
                </div>
            </div>
        </div>
        `;
    }

    document.getElementById("row").innerHTML = container;

    addMealClickEvent();
}
async function getMealDetails(id) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await response.json();
    showMealDetails(data.meals[0]);
}
function addMealClickEvent() {
    let meals = document.querySelectorAll(".meal");

    meals.forEach(meal => {
        meal.addEventListener("click", function () {
            let id = this.getAttribute("data-id");
            getMealDetails(id);
        });
    });
}
function showMealDetails(meal) {
    document.getElementById("row").innerHTML = `
    <div class="col-12 text-white">
        <div class="container mt-5">
            <div class="row">
                <div class="col-lg-3 col-sm-6 col-md-4">
                    <img src="${meal.strMealThumb}" class="w-100 rounded-4" alt="${meal.strMeal}">
                    <h2>${meal.strMeal}</h2>
                </div>
                <div class="col-md-9">
                    <h3>Instructions</h3>
                    <p>${meal.strInstructions}</p>

                    <p class="fw-bold fs-4">Area: ${meal.strArea}</p>
                    <p class="fw-bold fs-4">Category: ${meal.strCategory}</p>
                    <p class="fw-bold fs-4">Recipes :</p>

                    <div class="buttonn bg-black">
                        
                        <button class="btn btn-success m-1">
                            <a class="text-white text-decoration-none" href="${meal.strSource || '#'}" target="_blank">Source</a>
                        </button>

                        <button class="btn btn-danger m-1">
                            <a class="text-white text-decoration-none" href="${meal.strYoutube || '#'}" target="_blank">YouTube</a>
                        </button>
                    </div>

                    <div class="yyy mt-2">
                        <p class="text-white">Tags: ${meal.strTags || "No Tags"}</p>
                    </div>

                    <button class="btn btn-light mt-3" onclick="getData()">Back</button>
                </div>
            </div>
        </div>
    </div>
    `;
}




