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
