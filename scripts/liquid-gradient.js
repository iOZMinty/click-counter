let clickCount = 0;

const overlay = document.querySelector('.overlay');
const countDisplay = document.getElementById('count');

overlay.addEventListener('click', () => {

    clickCount++;

    countDisplay.textContent = clickCount;
});
