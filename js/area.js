


async function getData(){
    let responseData=await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list")

    let data= await responseData.json()
    displayDataArea(data);
    // console.log(data);
}
getData();

function displayDataArea(data){

let container='';
for(let i=0;i<data.meals.length;i++){
container+=`
  <div class="col-lg-3 col-sm-6 col-md-4 " onclick="getMealsOfArea('${data.meals[i].strArea}')">
                <i class="fa-solid fa-house-laptop fa-4x text-white"></i>
                <p class="text-white m-2">${data.meals[i].strArea}</p>

            </div>
`

}
document.getElementById('rowarea').innerHTML=container;
}

// 3) Get meals of selected area
   
async function getMealsOfArea(area){

    let responseArea=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data=await responseArea.json();
    console.log(data);
    displayMeals(data.meals);
}

// 4) Display meals inside clicked area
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

    document.getElementById("rowarea").innerHTML = container;
}
// 5) Load details of selected meal using search API
async function mealDetails(mealName) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`);
    let data = await response.json();

    localStorage.setItem("mealDetails", JSON.stringify(data.meals[0]));
    window.location.href = "details.html"; // افتح صفحة التفاصيل
}