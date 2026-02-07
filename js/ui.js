export function showCountry(data) {
    const c = data[0];
    document.getElementById("countryName").textContent = c.name.common;

    document.getElementById("countryContainer").innerHTML = `
    <div class="card">
      <img src="${c.flags.png}" alt="flag" />
      <p>Capital: ${c.capital}</p>
      <p>Population: ${c.population}</p>
      <p>Region: ${c.region}</p>
      <button id="saveBtn">Save Country</button>
    </div>
  `;
}
