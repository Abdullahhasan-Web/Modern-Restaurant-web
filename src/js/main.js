// Theme Management
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle?.querySelector('i');

function updateThemeIcon(isDark) {
    if (themeIcon) {
        if (isDark) {
            themeIcon.setAttribute('data-lucide', 'sun');
        } else {
            themeIcon.setAttribute('data-lucide', 'moon');
        }
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
}

if (localStorage.getItem('theme') === 'light') {
    body.classList.remove('dark');
    updateThemeIcon(false);
} else {
    body.classList.add('dark');
    updateThemeIcon(true);
}

themeToggle?.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
});

// Mobile Menu Navigation
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuLinks = mobileMenu?.querySelectorAll('a');

const openMenu = () => {
    mobileMenu?.classList.remove('translate-x-full');
    mobileMenu?.classList.add('translate-x-0');
    body.style.overflow = 'hidden';
};

const closeMenu = () => {
    mobileMenu?.classList.add('translate-x-full');
    mobileMenu?.classList.remove('translate-x-0');
    body.style.overflow = 'auto';
};

mobileMenuBtn?.addEventListener('click', openMenu);
closeMenuBtn?.addEventListener('click', closeMenu);

// Close menu on link click
mobileMenuLinks?.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close menu on backdrop click (if backdrop exists as parent or separate element)
mobileMenu?.addEventListener('click', (e) => {
    if (e.target === mobileMenu) closeMenu();
});

// Sticky Navbar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar?.classList.add('glass', 'py-4', 'shadow-2xl');
        navbar?.classList.remove('py-6', 'border-transparent');
    } else {
        navbar?.classList.remove('glass', 'py-4', 'shadow-2xl');
        navbar?.classList.add('py-6', 'border-transparent');
    }
});

// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Intersection Observer for Counters
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounters();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.counter')?.parentElement?.parentElement;
if (statsSection) observer.observe(statsSection);

// Swiper Testimonials
if (document.querySelector('.testimonials-swiper')) {
    new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 4000 },
        pagination: { el: '.swiper-pagination', clickable: true },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}

// Back to Top
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop?.classList.remove('opacity-0', 'invisible', 'translate-y-10');
        backToTop?.classList.add('opacity-100', 'visible', 'translate-y-0');
    } else {
        backToTop?.classList.add('opacity-0', 'invisible', 'translate-y-10');
        backToTop?.classList.remove('opacity-100', 'visible', 'translate-y-0');
    }
});

backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Add to Cart Logic (Mock)
document.querySelectorAll('button').forEach(btn => {
    if (btn.innerText.includes('Add To Order') || btn.innerText.includes('Add to Order')) {
        btn.addEventListener('click', () => {
            const dishName = btn.parentElement.querySelector('h3')?.innerText || 'This item';
            alert(`${dishName} added to your selection!`);
        });
    }
});


