const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', toggleMenu);

nav.addEventListener('click', (e) => {
  const clickedElement = e.target;

  if (clickedElement.closest('.nav-list li')) {
    toggleMenu();
  }
});

function toggleMenu() {
  burger.classList.toggle('active');
  nav.classList.toggle('active');
}
