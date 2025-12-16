// ========== TYPING + FULL OVERLAY FADE OUT ==========
document.addEventListener('DOMContentLoaded', function () {
  const overlay = document.getElementById('typingOverlay');
  const typingText = document.getElementById('typingText');
  const mainName = document.getElementById('mainName');
  const welcomeText = "Welcome to My Portfolio..";
  
  let i = 0;
  const typeInterval = setInterval(() => {
    if (i <= welcomeText.length) {
      typingText.textContent = welcomeText.slice(0, i);
      typingText.style.opacity = "1";
      i++;
    } else {
      clearInterval(typeInterval);
      setTimeout(() => {
        typingText.style.transition = "opacity 0.6s";
        typingText.style.opacity = "0";
        setTimeout(() => {
          overlay.style.transition = "opacity 0.6s";
          overlay.style.opacity = "0";
          setTimeout(() => {
            overlay.style.display = "none";
          }, 600);
        }, 600);
      }, 1200);
    }
  }, 80);
});

// ========== 3D TILT ==========
(function () {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/vanilla-tilt@1.7.0/lib/vanilla-tilt.min.js';
  script.onload = function () {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max: 10,
      speed: 400,
      glare: true,
      'max-glare': 0.3,
      scale: 1.03
    });
  };
  document.head.appendChild(script);
})();