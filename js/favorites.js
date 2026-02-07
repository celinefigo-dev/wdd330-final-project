const favCountries = JSON.parse(localStorage.getItem("favorites")) || [];
const list = document.getElementById("favCountries");

favCountries.forEach(c => {
    const li = document.createElement("li");
    li.textContent = c;
    list.appendChild(li);
});
