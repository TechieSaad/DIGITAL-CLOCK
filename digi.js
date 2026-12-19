// let digitalCLock = ()=>{
//     let dateObj = new Date();

//     let selectedSpan = document.getElementsByTagName('span');


//     //Hours
//     selectedSpan[0].innerText=dateObj.getHours();

//     //Minutes
//     selectedSpan[1].innerText=dateObj.getMinutes();

//     //Seconds
//     selectedSpan[2].innerText=dateObj.getSeconds();

//     //Date
//     selectedSpan[3].innerText=dateObj.getDate();

//     //Month

//     let curMonth = dateObj.getMonth()+1;
//     switch(curMonth)
//     {
//         case 1: curMonth = "January"
//         break;

//         case 2: curMonth = "Febraury"
//         break;

//         case 3: curMonth = "March"
//         break;

//         case 4: curMonth = "April"
//         break;

//         case 5: curMonth = "May"
//         break;

//         case 6: curMonth = "June"
//         break;

//         case 7: curMonth = "July"
//         break;

//         case 8: curMonth = "August"
//         break;

//         case 9: curMonth = "September"
//         break;

//         case 10: curMonth = "October"
//         break;

//         case 11: curMonth = "November"
//         break;

//         case 12: curMonth = "December"
//         break;
//     }
//     selectedSpan[4].innerText=curMonth;

//     //Year
//     selectedSpan[5].innerText=dateObj.getFullYear();

//     //Day

//     let curDay = dateObj.getDay();
//     switch(curDay)
//     {
//         case 1: curDay = "Monday"
//         break;

//         case 2: curDay = "Tuesday"
//         break;

//         case 3: curDay = "Wednesday"
//         break;

//         case 4: curDay = "Thursday"
//         break;

//         case 5: curDay = "Friday"
//         break;

//         case 6: curDay = "Saturday"
//         break;

//         case 7: curDay = "Sunday"
//         break;
//     }

//     selectedSpan[6].innerText=curDay;


//     //!------------------------------

//     selectedSpan[7].innerText=dateObj.toLocaleTimeString();
//     selectedSpan[8].innerText=dateObj.toLocaleDateString();

// }

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const clockEl = document.querySelector('.clock');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const dayEl = document.getElementById('day');
const dateEl = document.getElementById('date');
const amEl = document.getElementById('am');
const pmEl = document.getElementById('pm');
const fmt12Btn = document.getElementById('fmt12');
const fmt24Btn = document.getElementById('fmt24');

// 5 -> "05"
const pad = (n) => String(n).padStart(2, '0');

// Remember the chosen format between visits
let use12h = false;
try {
    use12h = localStorage.getItem('clock-format') === '12';
} catch (e) {
    // Storage can be blocked; fall back to 24h
}

let setFormat = (is12h) => {
    use12h = is12h;
    try {
        localStorage.setItem('clock-format', is12h ? '12' : '24');
    } catch (e) {}
    digitalCLock();
};

fmt12Btn.addEventListener('click', () => setFormat(true));
fmt24Btn.addEventListener('click', () => setFormat(false));

let digitalCLock = () => {
    const now = new Date();
    let hours = now.getHours();

    // 12-hour mode: 0 -> 12, 13 -> 1, and light the matching AM/PM indicator
    if (use12h) {
        const isPM = hours >= 12;
        hours = hours % 12 || 12;
        amEl.classList.toggle('on', !isPM);
        pmEl.classList.toggle('on', isPM);
    }

    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(now.getMinutes());
    secondsEl.textContent = pad(now.getSeconds());

    // getDay() gives 0 for Sunday, so the array starts with Sunday
    dayEl.textContent = DAYS[now.getDay()];
    dateEl.textContent = `${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;

    // Toggle state
    clockEl.classList.toggle('is12', use12h);
    fmt12Btn.setAttribute('aria-pressed', String(use12h));
    fmt24Btn.setAttribute('aria-pressed', String(!use12h));

    // Blink the colons once per second
    clockEl.classList.toggle('off', now.getSeconds() % 2 === 1);
};