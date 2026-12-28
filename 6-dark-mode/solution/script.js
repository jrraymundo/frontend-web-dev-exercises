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
