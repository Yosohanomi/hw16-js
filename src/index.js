// import { success, error, info } from '@pnotify/core';
// import '@pnotify/core/dist/PNotify.css';
// import '@pnotify/core/dist/BrightTheme.css';

fetch("https://restcountries.com/v3.1/name/eesti")
.then(response=> {
    return response.json()
})
.then(data=> {
    console.log(data);
})
function createMarkUp(data){

}