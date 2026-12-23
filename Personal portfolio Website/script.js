const helloBtn = document.getElementById("helloBtn");
const helloMessage = document.getElementById("helloMessage");

helloBtn.addEventListener("click", () => {
  helloMessage.textContent = "Thanks for visiting my portfolio! Feel free to reach out.";
});