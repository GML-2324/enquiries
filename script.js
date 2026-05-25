// ── Loading Screen ──
const loader = document.getElementById('loading-screen');

function hideLoader() {
    if (!loader) return;
    loader.classList.add('fade-out');
    setTimeout(() => loader.classList.add('hidden'), 500);
}

function showLoader() {
    if (!loader) return;
    loader.classList.remove('hidden', 'fade-out');
}

// Hide loader after page fully loads
function initLoader() {
    if (document.readyState === 'complete') {
        setTimeout(hideLoader, 400);
    } else {
        window.addEventListener('load', () => {
            setTimeout(hideLoader, 400);
        });
    }
}
initLoader();

// Fix for browser back button caching (bfcache)
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        hideLoader();
        // Close mobile menu if returning via bfcache
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) navLinks.classList.remove('active');
        const mobileToggle = document.querySelector('.mobile-toggle');
        if (mobileToggle) mobileToggle.innerHTML = '☰';
    }
});

window.addEventListener('pagehide', () => {
    hideLoader();
});

// Disables bfcache entirely on iOS Safari for seamless transitions
window.addEventListener('unload', () => {});

// Intercept page links to trigger loading transition for branding consistency
document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    // Only intercept same-origin, non-anchor, non-external links
    if (
        href &&
        !href.startsWith('http') &&
        !href.startsWith('#') &&
        !href.startsWith('mailto') &&
        !href.startsWith('tel')
    ) {
        e.preventDefault();
        
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) navLinks.classList.remove('active');
        const mobileToggle = document.querySelector('.mobile-toggle');
        if (mobileToggle) mobileToggle.innerHTML = '☰';

        showLoader();
        window.location.href = href;
    }
});

// ── Google Form Iframe Loader ──
function hideFormSpinner() {
    const spinner = document.querySelector('.form-loading-indicator');
    if (spinner) {
        spinner.classList.add('loaded');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                mobileToggle.innerHTML = '✕';
            } else {
                mobileToggle.innerHTML = '☰';
            }
        });
    }

    // Fade-in animations via Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.05
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });
});
