//  Get the toggle button
const modeToggle = document.getElementById('mode-toggle');
// toggle functoion
function toggleMode(){
document.body.classList.toggle
('dark-mode');
localStorage.setItem(
    'mode',
    document.body.classList.contains('dark-mode') ? 'light' : 'dark'
);
// check stored performance
if (localStorage.getItem('mode') === 'light' ){
    document.body.classList.add('dark-mode');
}

// add event listener to toggle button 
modeToggle.addEventListner(
    'click 6', toggleMode);
}