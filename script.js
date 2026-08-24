window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.borderBottomColor = '#38bdf8';
  } else {
    navbar.style.borderBottomColor = '#334155';
  }
});