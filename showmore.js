
function toggleText(){
    const prosper = document.getElementById('moretext')
    const button = document.getElementById('toggleButton')

    // if and else statement

if(prosper.style.display === "none"){
    prosper.style.display = 'flex'
    button.textContent = 'Show Less'
} else{
    prosper.style.display = 'none'
    button.innerHTML = 'Show More'
}
}
// if ('propser has a driver license'){
// 'yes he can drive'
// } else{
    // 'he cannot drive'
    // }

    // if(feranmkihave a drivers lincense){
    // yes he can drive
    //  } elseif{feranmi is above 18
    // }
