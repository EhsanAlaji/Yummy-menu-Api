

// get data of ingredient

async function getDataIngredient(){

    let responseIngredient=await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
    let data= await responseIngredient.json();
    console.log(data);
    displayDataIngredient(data);
}
getDataIngredient();

function displayDataIngredient(data){

    let container='';

    for(let i=0;i<30;i++){

        let desc = data.meals[i].strDescription;
        let shortDesc = desc ? desc.split(" ").slice(0, 10).join(" ") : "";

        container+=`
           <div class="col-lg-3 col-sm-6 col-md-4 overflow-hidden " onclick="getMeals('${data.meals[i].strIngredient}')">
            <div class="item-ingredient overflow-hidden">
                <i class="fa-solid fa-drumstick-bite fa-4x text-white"></i>
                <h3 class="text-white">${data.meals[i].strIngredient}</h3>
                <p class="text-white ">${shortDesc}</p>
            </div>
        </div>
        `;
    }

    document.getElementById("row-ingredient").innerHTML=container;
}
// 3) Get meals of selected ingredient
async function getMeals(ingredient) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
    let data = await response.json();
    displayMeals(data.meals);
}

// 4) Display meals inside clicked ingredient
function displayMeals(meals) {
    let container = '';

    for (let i = 0; i < meals.length; i++) {
        container += `
        <div class="col-lg-3 col-sm-6 col-md-4 mt-3">
            <div class="meals-item" onclick="mealDetails('${meals[i].strMeal}')">
                <img src="${meals[i].strMealThumb}" class="img-item" alt="">
                <div class="caption">
                    <p>${meals[i].strMeal}</p>
                </div>
            </div>
        </div>
        `;
    }

    document.getElementById("row-ingredient").innerHTML = container;
}
// 5) Load details of selected meal using search API
async function mealDetails(mealName) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
    let data = await response.json();

    localStorage.setItem("mealDetails", JSON.stringify(data.meals[0]));
    window.location.href = "details.html"; // افتح صفحة التفاصيل
}
