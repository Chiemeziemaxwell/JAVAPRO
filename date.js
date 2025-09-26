const hour = new Date().getHours();

let greetings;
if (hour < 18) {
    greetings = 'Good Morning';
} else if (hour < 18) {
    greetings = 'Good Afternoon';
} else if (hour < 20){
    greetings = 'Good Evening';
} else greetings = 'Good Night';
document.getElementById('greetings').textContent = greetings;

// Display Dates And Time

let time = document.getElementById('time');
setInterval(() => {
    let newTime = new Date();
    time.textContent = newTime.toLocaleTimeString();
});

let date = document.getElementById('date');
let newDate = new Date();
date.textContent = newDate.toLocaleDateString();


setInterval(() => {

})
setTimeout(() => {

})