import { getCountry } from "./api.js";
import { showCountry } from "./ui.js";

const params = new URLSearchParams(window.location.search);
const name = params.get("name");

getCountry(name)
  .then(showCountry)
  .catch(() => {
    document.body.innerHTML = "<h2>Error loading country</h2>";
  });
