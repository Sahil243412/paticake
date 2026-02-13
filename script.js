// ===================================
// Smooth Scroll Navigation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            const offset = document.querySelector('.navbar').offsetHeight;
            window.scrollTo({
                top: target.offsetTop - offset,
                behavior: 'smooth'
            });
            document.getElementById('navMenu').classList.remove('active');
        }
    });
});

// ===================================
// Mobile Menu Toggle
// ===================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => navMenu.classList.toggle('active'));

document.addEventListener('click', e => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// ===================================
// Active Nav Link on Scroll
// ===================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
    const scrollY = window.scrollY;
    const navH = document.querySelector('.navbar').offsetHeight;

    sections.forEach(sec => {
        const top = sec.offsetTop - navH - 120;
        const bottom = top + sec.offsetHeight;

        if (scrollY >= top && scrollY < bottom) {
            const id = sec.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNav, { passive: true });

// ===================================
// Navbar shadow on scroll
// ===================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.style.boxShadow = '0 6px 22px rgba(107,79,62,0.10)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(107,79,62,0.06)';
    }
}, { passive: true });
