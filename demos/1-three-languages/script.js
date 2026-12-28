const button = document.querySelector("#like");
let likes = 0;

function addLike() {
  likes = likes + 1;
  button.textContent = "Likes: " + likes;
}

button.addEventListener("click", addLike);
