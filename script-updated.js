// menu mobile
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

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

// Robot Assistant - Mouse Tracking
const robot = document.getElementById('robot');
if (robot) {
  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateRobotPosition() {
    const leftPupil = document.querySelector('.left-pupil');
    const rightPupil = document.querySelector('.right-pupil');
    
    if (leftPupil && rightPupil) {
      const leftEyeRect = document.querySelector('.left-eye').getBoundingClientRect();
      const rightEyeRect = document.querySelector('.right-eye').getBoundingClientRect();
      
      const leftEyeCenterX = leftEyeRect.left + leftEyeRect.width / 2;
      const leftEyeCenterY = leftEyeRect.top + leftEyeRect.height / 2;
      const rightEyeCenterX = rightEyeRect.left + rightEyeRect.width / 2;
      const rightEyeCenterY = rightEyeRect.top + rightEyeRect.height / 2;
      
      const leftAngle = Math.atan2(mouseY - leftEyeCenterY, mouseX - leftEyeCenterX);
      const rightAngle = Math.atan2(mouseY - rightEyeCenterY, mouseX - rightEyeCenterX);
      
      const pupilRadius = 3;
      leftPupil.style.left = (50 + Math.cos(leftAngle) * pupilRadius) + '%';
      leftPupil.style.top = (50 + Math.sin(leftAngle) * pupilRadius) + '%';
      
      rightPupil.style.left = (50 + Math.cos(rightAngle) * pupilRadius) + '%';
      rightPupil.style.top = (50 + Math.sin(rightAngle) * pupilRadius) + '%';
    }
    
    requestAnimationFrame(updateRobotPosition);
  }

  updateRobotPosition();
}
