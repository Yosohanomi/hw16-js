let t=document.querySelector("#userInput"),e=document.querySelector("#countryList"),n=document.querySelector("#countryCard");PNotify.defaults.styling="bootstrap4",PNotify.defaults.icons="bootstrap4";let o=_.debounce(function(){let o=t.value.trim();0===o.length?a():fetch(`https://restcountries.com/v3.1/name/${o}`).then(t=>t.json()).then(t=>{if(404===t.status){a(),e.innerHTML='<li class="text-muted">No countries found</li>';return}if(Array.isArray(t)){var o,l;return void(o=t,(a(),o.length>10)?PNotify.info({title:"Too many matches",text:"Please enter a more specific query!"}):1===o.length?r(o[0]):(l=o,n.style.display="none",e.innerHTML="",l.forEach(t=>{let n=document.createElement("li");n.textContent=t.name.common,n.addEventListener("click",()=>{r(t)}),e.appendChild(n)}),e.style.display="block"))}}).catch(t=>{console.error("Network error:",t),PNotify.error({title:"Network Error",text:"Failed to connect to server"})})},300);function r(t){e.style.display="none";let o=t.languages?Object.values(t.languages).join(", "):"No language data";n.innerHTML=`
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
                <p><strong>Languages:</strong> ${o}</p>
            </div>
        </div>
    `,n.style.display="block"}function a(){e.style.display="none",n.style.display="none",e.innerHTML=""}t.addEventListener("input",o);
//# sourceMappingURL=hw16-js.d608d9fd.js.map
