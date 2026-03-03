/* Mobile Menu Script */
const navbarToggle = document.getElementById('navbarToggle');
const navbarMenu = document.getElementById('navbarMenu');
navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('is-active');
    navbarMenu.classList.toggle('is-active');
});
        