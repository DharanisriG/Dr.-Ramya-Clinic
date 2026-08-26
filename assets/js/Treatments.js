/* ===========================================
   DR. RAMYA'S DENTAL CLINIC - TREATMENTS PAGE JS
   Mirrors the interaction patterns used on the
   Home and About pages for consistency.
   =========================================== */

document.addEventListener('DOMContentLoaded', function () {
    initPageLoader();
    initNavbarScroll();
    initSmoothScrolling();
    initAOS();
    initBackToTopButton();
    initFormHandling();
    initButtonRipple();
    initScrollReveal();
    initMobileMenuClose();
    setActiveNavLink();
});

/* ===========================================
   PAGE LOADER
   =========================================== */

function initPageLoader() {
    const pageLoader = document.querySelector('.page-loader');
    if (!pageLoader) return;

    window.addEventListener('load', function () {
        setTimeout(function () {
            pageLoader.classList.add('fade-out');
            setTimeout(function () {
                pageLoader.style.display = 'none';
            }, 600);
        }, 500);
    });
}

/* ===========================================
   NAVBAR SCROLL EFFECT
   =========================================== */

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar-custom');
    const heroSection = document.querySelector('.page-hero');
    if (!navbar || !heroSection) return;

    window.addEventListener('scroll', function () {
        const scrollPosition = window.scrollY;

        if (scrollPosition > heroSection.offsetHeight - 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ===========================================
   SMOOTH SCROLLING (for in-page anchors)
   =========================================== */

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ===========================================
   AOS ANIMATION INITIALIZATION
   =========================================== */

function initAOS() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-in-out'
    });
}

/* ===========================================
   BACK TO TOP BUTTON
   =========================================== */

function initBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ===========================================
   FORM HANDLING (Appointment Modal)
   =========================================== */

function initFormHandling() {
    const appointmentForm = document.getElementById('appointmentForm');

    if (appointmentForm) {
        appointmentForm.addEventListener('submit', handleAppointmentFormSubmit);
    }
}

function handleAppointmentFormSubmit(e) {
    e.preventDefault();

    showSuccessMessage('Your appointment request has been received! We will confirm your booking shortly.');

    const modalEl = document.getElementById('appointmentModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    if (modal) {
        modal.hide();
    }

    e.target.reset();
}

function showSuccessMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show';
    alertDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideIn 0.5s ease-out;
    `;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    const bsAlert = new bootstrap.Alert(alertDiv);

    setTimeout(() => {
        bsAlert.close();
        alertDiv.remove();
    }, 4000);
}

/* ===========================================
   BUTTON RIPPLE EFFECT
   =========================================== */

function initButtonRipple() {
    document.querySelectorAll('button, .btn, [role="button"]').forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/* ===========================================
   SCROLL REVEAL ANIMATIONS
   =========================================== */

function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-aos]');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

/* ===========================================
   MOBILE MENU CLOSE ON LINK CLICK
   =========================================== */

function initMobileMenuClose() {
    document.addEventListener('click', function (e) {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        const navbarToggler = document.querySelector('.navbar-toggler');

        if (!navbarCollapse || !navbarToggler) return;

        if (e.target.classList.contains('nav-link') && navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    });
}

/* ===========================================
   ACTIVE NAVBAR LINK (Treatments page is current)
   =========================================== */

function setActiveNavLink() {
    const menuItems = document.querySelectorAll('.navbar-custom .nav-link');

    menuItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href') || '';
        if (href === 'treatments.html') {
            item.classList.add('active');
        }
    });
}

/* Slide-in keyframes for success alerts (matches home/about pages) */
const treatmentsPageStyle = document.createElement('style');
treatmentsPageStyle.innerHTML = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(treatmentsPageStyle);

console.log('Dr. Ramya\'s Dental Clinic - Treatments Page Initialized');