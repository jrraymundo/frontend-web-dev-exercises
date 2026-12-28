const myName = "Sam";
const hour = new Date().getHours();

function greet(name) {
  if (hour < 12) {
    return "Good morning, I'm " + name + "!";
  } else {
    return "Hello, I'm " + name + "!";
  }
}

console.log(greet(myName));

const themeButton = document.querySelector("#theme-button");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
});

// 1. Make an array called hobbies with 3 hobbies in it

// 2. Write showHobbies(): empty the list, then loop over the array
//    and add one li with the class "card" for each hobby.
//    Call showHobbies() so the list appears

// 3. When Add is clicked, push the input's value into the array

// 4. Clear the input and call showHobbies() again

// 5. Do nothing if the input is empty
