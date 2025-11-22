
const row = document.getElementById('row');
const inputone = document.querySelector('.input');    
const inputtwo = document.querySelector('.input-2');  

async function SearchByName(nameMeals) {
  
  if (!nameMeals) {
    row.innerHTML = '';
    return;
  }

  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${nameMeals}`);
    const data = await response.json();
    DisplaySearchByName(data);
  } catch (err) {
    console.error(err);
    row.innerHTML = `<p class="text-white"> error   .</p>`;
  }
}





if (inputone) {
  inputone.addEventListener('blur', function () {
    SearchByName(inputone.value);
  });
}

// دالة العرض
function DisplaySearchByName(data) {
  let container = '';

  
  if (!data || !data.meals) {
    row.innerHTML = `<p class="text-white">No results found.</p>`;
    return;
  }

  
  for (let i = 0; i < data.meals.length; i++) {
    const meal = data.meals[i];
    container += `
      <div class="col-lg-3 col-sm-6 col-md-4 mt-3">
        <div class="meals-item">
          <img src="${meal.strMealThumb}" class="img-item" alt="${meal.strMeal}">
          <div class="caption">
            <p>${meal.strMeal}</p>
          </div>
        </div>
      </div>
    `;
  }

  // نكتب المحتوى مرة وحدة
  row.innerHTML = container;
}
