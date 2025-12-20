const userInput=document.querySelector("#userInput"),countryList=document.querySelector("#countryList"),countryCard=document.querySelector("#countryCard");PNotify.defaults.styling="bootstrap4",PNotify.defaults.icons="bootstrap4";const debouncedSearch=_.debounce(searchCountries,300);function searchCountries(){let t=userInput.value.trim();0===t.length?clearResults():fetch(`https://restcountries.com/v3.1/name/${t}`).then(t=>t.json()).then(t=>{if(404===t.status){clearResults(),countryList.innerHTML='<li class="text-muted">No countries found</li>';return}if(Array.isArray(t))return void displayResults(t)}).catch(t=>{console.error("Network error:",t),PNotify.error({title:"Network Error",text:"Failed to connect to server"})})}function displayResults(t){(clearResults(),t.length>10)?PNotify.info({title:"Too many matches",text:"Please enter a more specific query!"}):1===t.length?displayCountryCard(t[0]):displayCountryList(t)}function displayCountryList(t){countryCard.style.display="none",countryList.innerHTML="",t.forEach(t=>{let e=document.createElement("li");e.textContent=t.name.common,e.addEventListener("click",()=>{displayCountryCard(t)}),countryList.appendChild(e)}),countryList.style.display="block"}function displayCountryCard(t){countryList.style.display="none";let e=t.languages?Object.values(t.languages).join(", "):"No language data";countryCard.innerHTML=`
        <div class="row">
            <div class="col-md-4">
                <img src="${t.flags.png}" 
                     alt="Flag of ${t.name.common}" 
                     class="flag img-fluid">
            </div>
            <div class="col-md-8">
                <h2>${t.name.common}</h2>
                <p><strong>Official Name:</strong> ${t.name.official}</p>
                <p><strong>Capital:</strong> ${t.capital?t.capital[0]:"N/A"}</p>
                <p><strong>Population:</strong> ${t.population.toLocaleString()}</p>
                <p><strong>Region:</strong> ${t.region}</p>
                <p><strong>Languages:</strong> ${e}</p>
            </div>
        </div>
    `,countryCard.style.display="block"}function clearResults(){countryList.style.display="none",countryCard.style.display="none",countryList.innerHTML=""}userInput.addEventListener("input",debouncedSearch);
//# sourceMappingURL=hw16-js.54051db5.js.map
