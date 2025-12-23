const burger = document.querySelector('.burger');
const navMenu = document.querySelector('header nav ul');

burger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});
