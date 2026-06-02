// https://www.figma.com/design/jRexISM2uwOEQJ1fMuFkeE/interactive-rating-component?node-id=102-136&t=KOtVMsHH37ErFGJB-0
const allButtons = document.querySelectorAll(".numbers");
console.log(allButtons);
const submitButton = document.querySelector(".submit");
const ratingCard = document.getElementById("rating-card");
const thankYouCard = document.getElementById("thank-you-card");
const span = document.getElementById("rating-value");

let selectedButton;

allButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    selectedButton = e.target.textContent;
    console.log(selectedButton);
  });
});

submitButton.addEventListener("click", (e) => {
  if (!selectedButton) return;
  thankYouCard.style.display = "block";
  ratingCard.style.display = "none";
  span.textContent = selectedButton;
});
