const dropdown = document.querySelector(".dropdown");
const button = document.querySelector(".dropdown-btn");

button.addEventListener("click", () => {
    dropdown.classList.toggle("active");
});

document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("active");
    }
});