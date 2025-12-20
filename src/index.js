const userInput = document.querySelector("#userInput");
const countryList = document.querySelector("#countryList");
const countryCard = document.querySelector("#countryCard");

PNotify.defaults.styling = 'bootstrap4';
PNotify.defaults.icons = 'bootstrap4';

const debouncedSearch = _.debounce(searchCountries, 300);

userInput.addEventListener("input", debouncedSearch);

function searchCountries() {
    const searchQuery = userInput.value.trim();
    
    if (searchQuery.length === 0) {
        clearResults();
        return;
    }
    
    fetch(`https://restcountries.com/v3.1/name/${searchQuery}`)
        .then(response => response.json())
        .then(data => {
            if (data.status === 404) {
                clearResults();
                countryList.innerHTML = '<li class="text-muted">No countries found</li>';
                return;
            }
            if (Array.isArray(data)) {
                displayResults(data);
                return;
            }

        })
        .catch(error => {
            console.error('Network error:', error);
            PNotify.error({
                title: 'Network Error',
                text: 'Failed to connect to server'
            });
        });
}

function displayResults(countries) {
    clearResults();
    
    if (countries.length > 10) {
        PNotify.info({
            title: 'Too many matches',
            text: 'Please enter a more specific query!'
        });
        return;
    }

    if (countries.length === 1) {
        displayCountryCard(countries[0]);
        return;
    }

    displayCountryList(countries);
}

function displayCountryList(countries) {
    countryCard.style.display = 'none';
    countryList.innerHTML = '';
    
    countries.forEach(country => {
        const listItem = document.createElement('li');
        listItem.textContent = country.name.common;
        listItem.addEventListener('click', () => {
            displayCountryCard(country);
        });
        countryList.appendChild(listItem);
    });
    
    countryList.style.display = 'block';
}

function displayCountryCard(country) {
    countryList.style.display = 'none';
    
    const languages = country.languages ? 
        Object.values(country.languages).join(', ') : 
        'No language data';
    
    countryCard.innerHTML = `
        <div class="row">
            <div class="col-md-4">
                <img src="${country.flags.png}" 
                     alt="Flag of ${country.name.common}" 
                     class="flag img-fluid">
            </div>
            <div class="col-md-8">
                <h2>${country.name.common}</h2>
                <p><strong>Official Name:</strong> ${country.name.official}</p>
                <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : 'N/A'}</p>
                <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
                <p><strong>Region:</strong> ${country.region}</p>
                <p><strong>Languages:</strong> ${languages}</p>
            </div>
        </div>
    `;
    
    countryCard.style.display = 'block';
}

function clearResults() {
    countryList.style.display = 'none';
    countryCard.style.display = 'none';
    countryList.innerHTML = '';
}