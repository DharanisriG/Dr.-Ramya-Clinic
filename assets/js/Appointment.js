/* ===========================================
   DR. RAMYA'S DENTAL CLINIC - APPOINTMENT PAGE JS
   Mirrors the interaction patterns used across
   the existing site, plus full booking form
   validation and a success popup.
   =========================================== */

document.addEventListener('DOMContentLoaded', function () {
    initPageLoader();
    initNavbarScroll();
    initSmoothScrolling();
    initAOS();
    initBackToTopButton();
    initBookingFormValidation();
    initClearFormButton();
    initSuccessPopup();
    initButtonRipple();
    initScrollReveal();
    initMobileMenuClose();
    setMinDate();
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
   SET MINIMUM DATE (today) FOR PREFERRED DATE
   =========================================== */

function setMinDate() {
    const dateField = document.getElementById('preferredDate');
    if (!dateField) return;

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateField.setAttribute('min', `${yyyy}-${mm}-${dd}`);
}

/* ===========================================
   BOOKING FORM VALIDATION
   =========================================== */

function initBookingFormValidation() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    const validators = {
        fullName: validateFullName,
        patientAge: validateAge,
        patientGender: validateRequiredSelect,
        mobileNumber: validateMobile,
        emailAddress: validateEmail,
        preferredDate: validateDate,
        preferredTime: validateRequiredField,
        treatmentRequired: validateRequiredSelect
    };

    Object.keys(validators).forEach(function (fieldId) {
        const field = document.getElementById(fieldId);
        if (!field) return;

        const eventType = (field.tagName === 'SELECT') ? 'change' : 'blur';

        field.addEventListener(eventType, function () {
            validators[fieldId](field);
        });

        field.addEventListener('input', function () {
            if (field.classList.contains('is-invalid')) {
                validators[fieldId](field);
            }
        });
    });

   form.addEventListener('submit', function (e) {

    let isFormValid = true;

    Object.keys(validators).forEach(function (fieldId) {
        const field = document.getElementById(fieldId);
        if (!field) return;

        const fieldIsValid = validators[fieldId](field);

        if (!fieldIsValid) {
            isFormValid = false;
        }
    });

    if (!isFormValid) {
        e.preventDefault();

        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) {
            firstInvalid.focus();
        }
        return;
    }

    // Form is valid → allow PHP submission
});
}

function markFieldValid(field) {
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');
    return true;
}

function markFieldInvalid(field) {
    field.classList.remove('is-valid');
    field.classList.add('is-invalid');
    return false;
}

function validateFullName(field) {
    const value = field.value.trim();
    return value.length >= 2 ? markFieldValid(field) : markFieldInvalid(field);
}

function validateAge(field) {
    const value = parseInt(field.value, 10);
    return (!isNaN(value) && value >= 1 && value <= 120) ? markFieldValid(field) : markFieldInvalid(field);
}

function validateMobile(field) {
    const value = field.value.trim();
    const mobilePattern = /^[0-9+\-\s]{10,15}$/;
    return mobilePattern.test(value) ? markFieldValid(field) : markFieldInvalid(field);
}

function validateEmail(field) {
    const value = field.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value) ? markFieldValid(field) : markFieldInvalid(field);
}

function validateDate(field) {
    const value = field.value;
    if (!value) return markFieldInvalid(field);

    const selectedDate = new Date(value + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return selectedDate >= today ? markFieldValid(field) : markFieldInvalid(field);
}

function validateRequiredField(field) {
    const value = field.value.trim();
    return value.length > 0 ? markFieldValid(field) : markFieldInvalid(field);
}

function validateRequiredSelect(field) {
    return field.value !== '' ? markFieldValid(field) : markFieldInvalid(field);
}

/* ===========================================
   CLEAR FORM BUTTON
   =========================================== */

function initClearFormButton() {
    const clearBtn = document.getElementById('clearFormBtn');
    const form = document.getElementById('bookingForm');
    if (!clearBtn || !form) return;

    clearBtn.addEventListener('click', function () {
        setTimeout(function () {
            form.querySelectorAll('.form-control').forEach(function (field) {
                field.classList.remove('is-valid', 'is-invalid');
            });
        }, 0);
    });
}

/* ===========================================
   SUCCESS POPUP
   =========================================== */

function initSuccessPopup() {
    const overlay = document.getElementById('successPopupOverlay');
    const closeBtn = document.getElementById('successPopupClose');
    const okBtn = document.getElementById('successPopupOkBtn');

    if (!overlay) return;

    function closePopup() {
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closePopup);
    }

    if (okBtn) {
        okBtn.addEventListener('click', closePopup);
    }

    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) {
            closePopup();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('show')) {
            closePopup();
        }
    });
}

function openSuccessPopup() {
    const overlay = document.getElementById('successPopupOverlay');
    if (!overlay) return;

    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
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

console.log('Dr. Ramya\'s Dental Clinic - Appointment Page Initialized');