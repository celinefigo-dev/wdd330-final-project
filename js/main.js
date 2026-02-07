import { getCountry } from "./api.js";
import { saveRecent } from "./search.js";

document.getElementById("searchBtn").addEventListener("click", async () => {
    const name = document.getElementById("searchInput").value;
    saveRecent(name);
    window.location.href = `country.html?name=${name}`;
});
