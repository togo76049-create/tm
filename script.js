const bouton = document.getElementById("bouton");
const titre = document.querySelector("h1");

bouton.addEventListener("click", function () {
  titre.style.color = "red";
});
const reset = document.getElementById("reset");

reset.addEventListener("click", function () {
  titre.style.color = "purple";
});
