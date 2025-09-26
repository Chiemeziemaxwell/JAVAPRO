function showMore() {
    let moreText = document.getElementById('moreText');
    let button = document.getElementById('Showbutton');

    if (moreText.style.display === 'none') {
        moreText.style.display = 'flex';
        button.textContent = 'show less';
    } else {
        moreText.style.display = 'none';
        button.textContent = 'show more';
    }
}