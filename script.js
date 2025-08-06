const slider = document.getElementById('slider');
let scrollPosition = 0;

setInterval(() => {
  scrollPosition += 600;
  if (scrollPosition >= slider.scrollWidth) {
    scrollPosition = 0;
  }
  slider.scrollTo({
    left: scrollPosition,
    behavior: 'smooth'
  });
}, 3000);
