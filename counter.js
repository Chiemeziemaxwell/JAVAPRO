 let count = 0;    
//  initial count by 1 
function increase() {
    count++;
    // increase count by one
    document.getElementById("counter").textContent = count; 
    // update display
}
function decrease() {
    count--;
    // decrease cout by 1
    document.getElementById("counter").textContent = count; 
    // update display
}
function reset() {
    count = 0
    document.getElementById("counter").textContent = count;
    // update display

}