/* ===========================================
   DENTAL CLINIC WEBSITE - JAVASCRIPT
   Enhanced with Premium Animations & Interactions
   =========================================== */

document.addEventListener('DOMContentLoaded', function() {
    initPageLoader();
    initNavbarScroll();
    initSmoothScrolling();
    initAOS();
    initSwiperSlider();
    initBackToTopButton();
    initCounterAnimation();
    initFormHandling();
    initBackToTopScroll();
    initButtonRipple();
    initScrollReveal();
});

/* ===========================================
   PAGE LOADER
   =========================================== */

function initPageLoader() {
    const pageLoader = document.querySelector('.page-loader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            pageLoader.classList.add('fade-out');
            setTimeout(function() {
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
    const heroSection = document.querySelector('.hero-section');
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        if (scrollPosition > heroSection.offsetHeight - 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ===========================================
   SMOOTH SCROLLING
   =========================================== */

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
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
   SWIPER SLIDER INITIALIZATION
   =========================================== */

function initSwiperSlider() {
    const testimonialSwiper = new Swiper('.testimonials-swiper', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 30,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.testimonials-next',
            prevEl: '.testimonials-prev'
        },
        breakpoints: {
            768: {
                slidesPerView: 2
            },
            1024: {
                slidesPerView: 3
            }
        }
    });
}

/* ===========================================
   BACK TO TOP BUTTON
   =========================================== */

function initBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ===========================================
   COUNTER ANIMATION
   =========================================== */

function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter-up');
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateCounter(entry.target);
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

/* ===========================================
   FORM HANDLING
   =========================================== */

function initFormHandling() {
    const contactForm = document.getElementById('contactForm');
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', handleAppointmentFormSubmit);
    }
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const phone = document.getElementById('contactPhone').value;
    const message = document.getElementById('contactMessage').value;
    
    showSuccessMessage('Thank you for your message! We will get back to you soon.');
    
    e.target.reset();
}

function handleAppointmentFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.elements[0].value;
    const email = formData.get('email') || e.target.elements[1].value;
    const phone = formData.get('phone') || e.target.elements[2].value;
    const treatment = formData.get('treatment') || e.target.elements[3].value;
    const date = formData.get('date') || e.target.elements[4].value;
    
    showSuccessMessage('Your appointment request has been received! We will confirm your booking shortly.');
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('appointmentModal'));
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
   BACK TO TOP SCROLL EFFECT
   =========================================== */

function initBackToTopScroll() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
}

/* ===========================================
   NAVBAR ACTIVE LINK HIGHLIGHTING
   =========================================== */

document.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-custom .nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* ===========================================
   UTILITY FUNCTION: ADD SLIDE-IN ANIMATION
   =========================================== */

const style = document.createElement('style');
style.innerHTML = `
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
    
    .slide-in {
        animation: slideIn 0.5s ease-out;
    }
`;
document.head.appendChild(style);

/* ===========================================
   PREVENT DEFAULT FORM SUBMISSIONS
   =========================================== */

document.addEventListener('submit', function(e) {
    const form = e.target;
    
    if (!form.id || (form.id !== 'contactForm' && form.id !== 'appointmentForm')) {
        return;
    }
});

/* ===========================================
   MOBILE MENU CLOSE ON LINK CLICK
   =========================================== */

document.addEventListener('click', function(e) {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler');
    
    if (e.target.classList.contains('nav-link') && navbarCollapse.classList.contains('show')) {
        navbarToggler.click();
    }
});

/* ===========================================
   LAZY LOADING IMAGES (Optional)
   =========================================== */

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ===========================================
   TOOLTIP INITIALIZATION (Bootstrap)
   =========================================== */

document.addEventListener('DOMContentLoaded', function() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

/* ===========================================
   ACTIVE NAVBAR LINK ON PAGE LOAD
   =========================================== */

function setActiveNavLink() {
    const currentLocation = window.location.href;
    const menuItems = document.querySelectorAll('.nav-link');
    
    menuItems.forEach(item => {
        if (item.href === currentLocation) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

setActiveNavLink();

/* ===========================================
   PREVENT FORM RESUBMISSION
   =========================================== */

if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

/* ===========================================
   LOG INITIALIZATION
   =========================================== */

console.log('Dr. Ramya\'s Dental Clinic Website - Successfully Initialized');

/* ===========================================
   BUTTON RIPPLE EFFECT
   =========================================== */

function initButtonRipple() {
    document.querySelectorAll('button, .btn, [role="button"]').forEach(button => {
        button.addEventListener('click', function(e) {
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
