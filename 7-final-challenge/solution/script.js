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

const hobbies = ["Cooking", "Basketball", "Video games"];
const hobbyList = document.querySelector("#hobby-list");
const hobbyInput = document.querySelector("#hobby-input");
const addButton = document.querySelector("#add-button");

function showHobbies() {
  hobbyList.textContent = "";

  for (const hobby of hobbies) {
    const item = document.createElement("li");
    item.textContent = hobby;
    item.classList.add("card");
    hobbyList.append(item);
  }
}

addButton.addEventListener("click", function () {
  const newHobby = hobbyInput.value.trim();

  if (newHobby === "") {
    return;
  }

  hobbies.push(newHobby);
  hobbyInput.value = "";
  showHobbies();
});

showHobbies();
