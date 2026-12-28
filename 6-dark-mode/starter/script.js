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

// 2. Find the button with document.querySelector("#theme-button")

// 3. Listen for a "click" with addEventListener

// 4. On click, run document.body.classList.toggle("dark")

// Bonus: change the button text to "Light mode"
