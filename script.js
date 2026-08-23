document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

const greetings = [
  "Bonjour!",
  "السلام علیکم!",
  "آداب!",
  "Hello!"
];

let greetingIndex = 0;
const greetingElement = document.getElementById('dynamic-greeting');

if (greetingElement) {
  setInterval(() => {
    greetingElement.style.opacity = '0';
    setTimeout(() => {
      greetingIndex = (greetingIndex + 1) % greetings.length;
      greetingElement.textContent = greetings[greetingIndex];
      greetingElement.style.opacity = '1';
    }, 400);
  }, 3000);
}