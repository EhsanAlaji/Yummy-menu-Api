let roww = document.getElementById('row');
let inputName = document.querySelector('.input');
let inputLetter = document.querySelector('.input-2');

async function SearchByLetter(LetterMeals) {

  if (!LetterMeals) {
    roww.innerHTML = '';
    return;
  }

  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${LetterMeals}`);
    const data = await response.json();
    DisplaySearchByName(data);
    console.log(data);
  } catch (err) {
    console.error(err);
    roww.innerHTML = `<p class="text-white">حدث خطأ أثناء جلب البيانات.</p>`;
  }
}

// بحث مبدئي (اختياري)


// الحدث الصحيح على inputtwo وليس inputone
if (inputLetter) {
  inputLetter.addEventListener('blur', function () {
    SearchByLetter(inputLetter.value.trim());
  });
}

function DisplaySearchByName(data) {
  let container = '';

  if (!data || !data.meals) {
    roww.innerHTML = `<p class="text-white">No results found.</p>`;
    return;
  }

  for (let i = 0; i < data.meals.length; i++) {
    const meal = data.meals[i];
    container += `
      <div class="col-md-3 mt-3 mt-3">
        <div class="meals-item">
          <img src="${meal.strMealThumb}" class="img-item" alt="${meal.strMeal}">
          <div class="caption">
            <p>${meal.strMeal}</p>
          </div>
        </div>
      </div>
    `;
  }

  roww.innerHTML = container;
}
