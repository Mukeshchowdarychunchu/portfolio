// Initialize ScrollReveal
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
    reset: false // Animations happen only once
});

// Hero Animations
sr.reveal('.hero-content', { origin: 'left' });
sr.reveal('.hero-image', { origin: 'right', delay: 400 });

// Section Animations
sr.reveal('.section-title', { delay: 100 });
sr.reveal('.glass-card', { interval: 200, distance: '40px' });

// Skill Tags Animation
sr.reveal('.skill-tag', { 
    interval: 50, 
    origin: 'bottom', 
    distance: '20px',
    scale: 0.9
});

// Tech Pills Animation
sr.reveal('.tech-pill', { 
    interval: 50, 
    origin: 'left', 
    distance: '10px' 
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(10, 10, 12, 0.95)';
        nav.style.padding = '0.7rem 0';
        nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    } else {
        nav.style.background = 'rgba(10, 10, 12, 0.7)';
        nav.style.padding = '1rem 0';
        nav.style.boxShadow = 'none';
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});



// Console Greeting for Devs
console.log("%c Portfolio of Chunchu Mukesh Chowdary ", "background: #4f46e5; color: #fff; font-size: 20px; font-weight: bold; border-radius: 5px; padding: 10px;");
console.log("Built with modern web technologies and a focus on performance.");
