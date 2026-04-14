// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    // Animate hamburger
    const spans = menuToggle.querySelectorAll('span');
    if (navMenu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu when a link is clicked
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Scroll Reveal Animation =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// ===== Staggered Service Card Animation =====
const serviceCards = document.querySelectorAll('.service-card.reveal');
const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add a staggered delay based on index
            const cardIndex = Array.from(serviceCards).indexOf(entry.target);
            entry.target.style.transitionDelay = `${cardIndex * 0.12}s`;
            entry.target.classList.add('active');
            serviceObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

serviceCards.forEach(card => serviceObserver.observe(card));

// ===== Staggered Why-Us Card Animation =====
const whyCards = document.querySelectorAll('.why-card.reveal');
const whyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const cardIndex = Array.from(whyCards).indexOf(entry.target);
            entry.target.style.transitionDelay = `${cardIndex * 0.1}s`;
            entry.target.classList.add('active');
            whyObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

whyCards.forEach(card => whyObserver.observe(card));

// ===== Counter Animation for Stats =====
function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const isPercent = target.includes('%');
    const isPlus = target.includes('+');
    const isSlash = target.includes('/');
    let numericValue;

    if (isSlash) {
        // Handle "24/7" format
        el.textContent = target;
        return;
    }

    numericValue = parseInt(target.replace(/[^0-9]/g, ''));
    const suffix = target.replace(/[0-9]/g, '');
    const stepDuration = duration / numericValue;

    const counter = setInterval(() => {
        start++;
        el.textContent = start + suffix;
        if (start >= numericValue) {
            clearInterval(counter);
            el.textContent = target;
        }
    }, stepDuration);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statItems = entry.target.querySelectorAll('.stat-item h3');
            statItems.forEach(item => {
                animateCounter(item, item.textContent);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ===== Contact Form Submission =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalHTML = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Inquiry Sent!';
            btn.style.opacity = '1';
            btn.style.background = '#4CAF50';
            contactForm.reset();

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        }, 1800);
    });
}
