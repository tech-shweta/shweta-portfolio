/* ============================================================
   CUSTOM CURSOR
   Tracks mouse and moves two layered circles
   ============================================================ */
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  follower.style.left = e.clientX + 'px';
  follower.style.top = e.clientY + 'px';
});

// Cursor grows on hover over interactive elements
document.querySelectorAll('a, button, .project-card, .contact-card, .skill-badge').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    follower.style.width = '50px';
    follower.style.height = '50px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.width = '30px';
    follower.style.height = '30px';
  });
});


/* ============================================================
   NAVBAR SCROLL EFFECT
   Adds solid background after scrolling 80px
   ============================================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});


/* ============================================================
   HAMBURGER MENU (MOBILE)
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});


/* ============================================================
   TYPEWRITER EFFECT
   Cycles through job titles character by character
   To change titles: edit the words[] array below
   ============================================================ */
const words = [
  'Data Analyst',
  'Power BI Developer',
  'SQL Expert',
  'Python Enthusiast',
  'Business Intelligence MBA',
  'Data Storyteller',
  'AI Tools User'          // Added to show modern AI awareness
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterEl = document.getElementById('typewriter');

function type() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  // Fully typed — pause then start deleting
  if (!isDeleting && charIndex === currentWord.length) {
    setTimeout(() => { isDeleting = true; }, 1800);
  }

  // Fully deleted — move to next word
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 60 : 100);
}

type(); // start on page load


/* ============================================================
   SCROLL REVEAL ANIMATION
   Elements with class "reveal" animate in when scrolled into view
   ============================================================ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


/* ============================================================
   CONTACT FORM HANDLER
   Prevents page reload on submit — shows success message
   Connect to Formspree later to actually send emails
   ============================================================ */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = '✅ Message Sent!';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  });
}


/* ============================================================
   ACTIVE NAV LINK HIGHLIGHT
   Highlights the nav link matching the section you're viewing
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinksList = document.querySelectorAll('.nav-links a');

new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinksList.forEach(link => link.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = '#e63946';
    }
  });
}, { threshold: 0.5 }).observe
  ? sections.forEach(s => new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinksList.forEach(link => link.style.color = '');
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.style.color = '#e63946';
        }
      });
    }, { threshold: 0.5 }).observe(s))
  : null;