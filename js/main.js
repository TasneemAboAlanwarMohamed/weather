

// const apiKey = '235fa4a3791e475484610605250611';
// const searchInput = document.querySelector('#searchInput');
// const searchBtn = document.querySelector('#searchBtn');

// async function getWeather(city) {

//     try {
//         const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`);
//         const data = await response.json();

//         displayWeather(data)
//     } catch (error) {
//         console.log('error fetching weather : ', error);
//     }
// }


// function displayWeather(data) {
//     const forecast = data.forecast.forecastday;

//     //day1
//     const day1 = document.getElementById("day1");
//     const current = forecast[0];

//     const date = new Date(current.date);
//     const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

//     day1.innerHTML = `<div class="card-header d-flex justify-content-between">
//                         <span class="second-color ms-2">${dayName}</span>
//                         <span class="second-color me-2">${date.toLocaleDateString()}</span>
//                     </div>

//                     <div class="card-body">
//                         <h3 class="second-color pt-3">${data.location.name}</h3>
//                         <h2 class="py-3 ">${current.day.avgtemp_c}<sup>o</sup> C</h2>
//                         <img src="https:${current.day.condition.icon}" alt="moon">
//                         <p class="blue-color">${current.day.condition.text}</p>
//                     </div>

//                     <div class="custom mt-4 mb-3">
//                         <span class="second-color">
//                         <img src="./images/icon-umberella.png" alt="">
//                         ${current.day.daily_chance_of_rain}%

//                     </span>
//                     <span class="second-color mx-3">
//                         <img src="./images/icon-wind.png" alt="">
//                          ${current.day.maxwind_kph} km/h
//                     </span>
//                     <span class="second-color">
//                         <img src="./images/icon-compass.png" alt="">
//                         ${data.current.wind_dir}
//                     </span>
//                     </div>`;


// //day2
// const day2 = document.getElementById("day2");
// const dayData2 = forecast[1];
// const date2 = new Date(dayData2.date);
// const dayName2 = date2.toLocaleDateString("en-US", { weekday: "long" });

// day2.innerHTML = ` <div class="card-header">
//                         <span class="second-color ">${dayName2}</span>
                        
//                     </div>
                    

//                     <div class="card-body">
                        
                        
//                         <img class="my-5" src="https:${dayData2.day.condition.icon}" alt="sun">
//                         <p class="degree mb-0 fs-3 fw-bold"> ${dayData2.day.avgtemp_c} <sup>o</sup>C</p>
//                         <small class="second-color mb-5 ms-2 fs-5"> ${dayData2.day.mintemp_c} <sup>o</sup></small>
//                         <p class="blue-color my-4">${dayData2.day.condition.text}</p>

//                     </div>
// `
// //day3    
// const day3 = document.getElementById("day3");
// const dayData3 = forecast[2];
// const date3 = new Date(dayData3.date);
// const dayName3 = date3.toLocaleDateString("en-US", { weekday: "long" });

// day3.innerHTML = `<div class="card-header">
//                         <span class="second-color">${dayName3}</span>
//                     </div>

//                     <div class="card-body d-flex flex-column align-items-center">
//                         <img class="my-5" src="https:${dayData3.day.condition.icon}" alt="sun">
//                         <p class="degree mb-0 fs-3 fw-bold">${dayData3.day.avgtemp_c}<sup>o</sup>C</p>
//                         <small class="second-color mb-5 ms-2 fs-5">${dayData3.day.mintemp_c}<sup>o</sup></small>
//                         <p class="blue-color my-4">${dayData3.day.condition.text}</p>
//               </div>`;
// }

// window.addEventListener('DOMContentLoaded', ()=>{
// getWeather('Accra');
// })

// searchBtn.addEventListener('click', function () {
//     const city = searchInput.value.trim();
//     if (city !== "") {
//         getWeather(city);
//     }
// });


const apiKey = '235fa4a3791e475484610605250611';
const searchInput = document.querySelector('#searchInput');
const searchBtn = document.querySelector('#searchBtn');


async function getWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${lat},${lon}&days=3`);
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        console.log('error fetching weather : ', error);
    }
}


async function getWeather(city) {
    try {
        const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`);
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        console.log('error fetching weather : ', error);
    }
}


function displayWeather(data) {
    const forecast = data.forecast.forecastday;

    
    const day1 = document.getElementById("day1");
    const current = forecast[0];
    const date1 = new Date(current.date);
    const dayName1 = date1.toLocaleDateString("en-US", { weekday: "long" });

    day1.innerHTML = `
        <div class="card-header d-flex justify-content-between">
            <span class="second-color ms-2">${dayName1}</span>
            <span class="second-color me-2">${date1.toLocaleDateString()}</span>
        </div>
        <div class="card-body">
            <h3 class="second-color pt-3">${data.location.name}</h3>
            <h2 class="py-3 ">${current.day.avgtemp_c}<sup>o</sup> C</h2>
            <img src="https:${current.day.condition.icon}" alt="moon">
            <p class="blue-color">${current.day.condition.text}</p>
        </div>
        <div class="custom mt-4 mb-3">
            <span class="second-color">
                <img src="./images/icon-umberella.png" alt="">
                ${current.day.daily_chance_of_rain}%
            </span>
            <span class="second-color mx-3">
                <img src="./images/icon-wind.png" alt="">
                ${current.day.maxwind_kph} km/h
            </span>
            <span class="second-color">
                <img src="./images/icon-compass.png" alt="">
                ${data.current.wind_dir}
            </span>
        </div>`;

   
    const day2 = document.getElementById("day2");
    const dayData2 = forecast[1];
    const date2 = new Date(dayData2.date);
    const dayName2 = date2.toLocaleDateString("en-US", { weekday: "long" });

    day2.innerHTML = `
        <div class="card-header">
            <span class="second-color">${dayName2}</span>
        </div>
        <div class="card-body d-flex flex-column align-items-center">
            <img class="my-5" src="https:${dayData2.day.condition.icon}" alt="sun">
            <p class="degree mb-0 fs-3 fw-bold">${dayData2.day.avgtemp_c}<sup>o</sup>C</p>
            <small class="second-color mb-5 ms-2 fs-5">${dayData2.day.mintemp_c}<sup>o</sup></small>
            <p class="blue-color my-4">${dayData2.day.condition.text}</p>
        </div>`;

    // ======= DAY 3 =======
    const day3 = document.getElementById("day3");
    const dayData3 = forecast[2];
    const date3 = new Date(dayData3.date);
    const dayName3 = date3.toLocaleDateString("en-US", { weekday: "long" });

    day3.innerHTML = `
        <div class="card-header">
            <span class="second-color">${dayName3}</span>
        </div>
        <div class="card-body d-flex flex-column align-items-center">
            <img class="my-5" src="https:${dayData3.day.condition.icon}" alt="sun">
            <p class="degree mb-0 fs-3 fw-bold">${dayData3.day.avgtemp_c}<sup>o</sup>C</p>
            <small class="second-color mb-5 ms-2 fs-5">${dayData3.day.mintemp_c}<sup>o</sup></small>
            <p class="blue-color my-4">${dayData3.day.condition.text}</p>
        </div>`;
}

// ==================== عند تحميل الصفحة ====================
window.addEventListener('DOMContentLoaded', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                getWeatherByCoords(lat, lon); // بيانات حسب الموقع
            },
            () => {
                getWeather('Accra, Ghana'); // fallback لو رفض المستخدم
            }
        );
    } else {
        getWeather('Accra, Ghana'); // fallback لو المتصفح مش بيدعم Geolocation
    }
});

// ==================== البحث اليدوي ====================
searchBtn.addEventListener('click', function () {
    const city = searchInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});