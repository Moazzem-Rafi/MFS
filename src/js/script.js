let errorMsg = document.getElementById("errorMsg");
let successMsg = document.getElementById("successMsg");
let mbNumber = document.getElementById("mbNumber");
let pinNumber = document.getElementById("pinNumber");
let lGBtn = document.getElementById("lGBtn");

lGBtn.addEventListener("click", () => {
  if (mbNumber.value == "01793739594" && pinNumber.value == "1234") {
    errorMsg.setAttribute("hidden", true);
    successMsg.removeAttribute("hidden");
    mbNumber.value = "";
    pinNumber.value = "";
  } else {
    errorMsg.removeAttribute("hidden");
    successMsg.setAttribute("hidden", true);
    mbNumber.value = "";
    pinNumber.value = "";
  }
});
