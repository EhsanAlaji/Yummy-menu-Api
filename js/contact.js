// Regex Patterns
let nameRegex = /^[a-zA-Z ]+$/;
let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
let phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/; // للمصري
let ageRegex = /^([1-9][0-9]?)$/;
let passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

// Input Elements
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let phoneInput = document.getElementById("phone");
let ageInput = document.getElementById("age");
let passInput = document.getElementById("password");
let repassInput = document.getElementById("repassword");

// Error Divs
let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let phoneError = document.getElementById("phoneError");
let ageError = document.getElementById("ageError");
let passError = document.getElementById("passError");
let repassError = document.getElementById("repassError");

// Validation Function
function validate(input, regex, errorDiv) {
    if (regex.test(input.value)) {
        errorDiv.style.display = "none";
        input.style.border = "2px solid green";
        return true;
    } else {
        errorDiv.style.display = "block";
        input.style.border = "2px solid red";
        return false;
    }
}

// Event Listeners
nameInput.addEventListener("keyup", () => validate(nameInput, nameRegex, nameError));
emailInput.addEventListener("keyup", () => validate(emailInput, emailRegex, emailError));
phoneInput.addEventListener("keyup", () => validate(phoneInput, phoneRegex, phoneError));
ageInput.addEventListener("keyup", () => validate(ageInput, ageRegex, ageError));
passInput.addEventListener("keyup", () => validate(passInput, passRegex, passError));

repassInput.addEventListener("keyup", () => {
    if (repassInput.value === passInput.value && repassInput.value !== "") {
        repassError.style.display = "none";
        repassInput.style.border = "2px solid green";
    } else {
        repassError.style.display = "block";
        repassInput.style.border = "2px solid red";
    }
});
