// menu mobile (guardado para evitar erro quando elementos não existem)
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

// revelação ao rolar
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(r => observer.observe(r));

// navbar color change on scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// typing effect for subtitle
const subtitles = ['Infraestrutura', 'Redes', 'Virtualização'];
let subIndex = 0;
let charIndex = 0;
const typingEl = document.querySelector('.subtitle');
function type() {
  if (!typingEl) return;
  if (charIndex < subtitles[subIndex].length) {
    typingEl.textContent += subtitles[subIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, 150);
  } else {
    setTimeout(erase, 1000);
  }
}
function erase() {
  if (!typingEl) return;
  if (charIndex > 0) {
    typingEl.textContent = subtitles[subIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 100);
  } else {
    subIndex = (subIndex + 1) % subtitles.length;
    setTimeout(type, 300);
  }
}
setTimeout(type, 500);

// download CV button action
const cvBtn = document.getElementById('downloadCv');
if (cvBtn) {
  cvBtn.addEventListener('click', () => {
    const icon = cvBtn.querySelector('i');
    if (icon) {
      icon.classList.remove('fa-download');
      icon.classList.add('fa-check');
    }
    cvBtn.disabled = true;
    cvBtn.textContent = ' CV baixado';
  });
}

// Robot eye-tracking (efficient, uses continuous rAF, Math.atan2)
(function(){
  const robot = document.getElementById('robot');
  if(!robot) return;
  
  const leftEye = robot.querySelector('.left-eye');
  const rightEye = robot.querySelector('.right-eye');
  const leftPupil = robot.querySelector('.left-pupil');
  const rightPupil = robot.querySelectorAll('.robot-pupil')[1];
  const led = robot.querySelector('.robot-led');

  let mouseX = window.innerWidth/2;
  let mouseY = window.innerHeight/2;
  let hovering = false;

  function updateEyes(){
    if(!leftEye || !rightEye || !leftPupil || !rightPupil) return;
    
    const updateSingleEye = (eye, pupil) => {
      const rect = eye.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = mouseX - cx;
      const dy = mouseY - cy;
      const angle = Math.atan2(dy, dx);
      
      const baseRad = rect.width * 0.35;
      const radius = hovering ? baseRad * 1.2 : baseRad;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      
      pupil.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`;
    };

    updateSingleEye(leftEye, leftPupil);
    updateSingleEye(rightEye, rightPupil);
    
    requestAnimationFrame(updateEyes);
  }
  
  updateEyes();

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, {passive: true});

  robot.addEventListener('mouseenter', () => {
    hovering = true;
    robot.classList.add('interactive');
    if(led){
      led.style.animation = 'none';
      led.style.background = '#0f0';
    }
  });

  robot.addEventListener('mouseleave', () => {
    hovering = false;
    robot.classList.remove('interactive');
    if(led){
      led.style.animation = '';
      led.style.background = '';
    }
  });

  robot.addEventListener('click', () => {
    console.log('robot clicked');
    robot.classList.add('robot-clicked');
    if(leftPupil) leftPupil.style.background = '#ffff00';
    if(rightPupil) rightPupil.style.background = '#ffff00';
    if(led) led.style.background = '#ffff00';
    
    setTimeout(() => {
      robot.classList.remove('robot-clicked');
      if(leftPupil) leftPupil.style.background = '';
      if(rightPupil) rightPupil.style.background = '';
      if(led) led.style.background = hovering ? '#0f0' : '';
    }, 400);
  });
})();
