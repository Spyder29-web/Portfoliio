// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const typewriterElement = document.getElementById('typewriter');
const contactForm = document.getElementById('contactForm');
const navbar = document.querySelector('.navbar');

// Typewriter Effect
class TypeWriter {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.isDeleting ? this.speed / 2 : this.speed;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500; // Pause before next text
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Initialize typewriter effect
document.addEventListener('DOMContentLoaded', () => {
    const texts = [
        'Full Stack Developer',
        'UI/UX Designer',
        'Problem Solver',
        'Tech Enthusiast'
    ];
    
    new TypeWriter(typewriterElement, texts, 100);
});

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.4)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const observerOptions = {
    root: null,
    rootMargin: '-70px 0px -70px 0px',
    threshold: 0.3
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const targetId = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${targetId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Form Validation
class FormValidator {
    constructor(form) {
        this.form = form;
        this.fields = {
            name: {
                element: form.querySelector('#name'),
                validate: (value) => value.trim().length >= 2,
                message: 'Name must be at least 2 characters long'
            },
            email: {
                element: form.querySelector('#email'),
                validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
                message: 'Please enter a valid email address'
            },
            subject: {
                element: form.querySelector('#subject'),
                validate: (value) => value.trim().length >= 3,
                message: 'Subject must be at least 3 characters long'
            },
            message: {
                element: form.querySelector('#message'),
                validate: (value) => value.trim().length >= 10,
                message: 'Message must be at least 10 characters long'
            }
        };
        
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            field.element.addEventListener('blur', () => this.validateField(fieldName));
            field.element.addEventListener('input', () => {
                if (field.element.parentElement.classList.contains('error')) {
                    this.validateField(fieldName);
                }
            });
        });
    }

    validateField(fieldName) {
        const field = this.fields[fieldName];
        const value = field.element.value;
        const formGroup = field.element.parentElement;
        const errorElement = formGroup.querySelector('.form-error');

        if (!field.validate(value)) {
            formGroup.classList.add('error');
            errorElement.textContent = field.message;
            return false;
        } else {
            formGroup.classList.remove('error');
            return true;
        }
    }

    validateForm() {
        let isValid = true;
        Object.keys(this.fields).forEach(fieldName => {
            if (!this.validateField(fieldName)) {
                isValid = false;
            }
        });
        return isValid;
    }

    handleSubmit(e) {
        e.preventDefault();
        
        if (this.validateForm()) {
            this.submitForm();
        }
    }

    submitForm() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Show loading state
        const submitButton = this.form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate form submission (replace with actual submission logic)
        setTimeout(() => {
            // Show success message
            this.showSuccessMessage();
            
            // Reset form
            this.form.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    }

    showSuccessMessage() {
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = 'Message sent successfully! I\'ll get back to you soon.';
        successMessage.style.cssText = `
            background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
            color: white;
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            margin-top: 1rem;
            text-align: center;
            animation: fadeInUp 0.5s ease-out;
        `;
        
        this.form.appendChild(successMessage);
        
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
}

// Initialize form validation
if (contactForm) {
    new FormValidator(contactForm);
}

// Scroll Animations
class ScrollAnimator {
    constructor() {
        this.elements = document.querySelectorAll('.skill-card, .project-card');
        this.observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // Animate skill bars
                    if (entry.target.classList.contains('skill-card')) {
                        const levelBar = entry.target.querySelector('.level-bar');
                        if (levelBar) {
                            const width = levelBar.style.width;
                            levelBar.style.width = '0';
                            setTimeout(() => {
                                levelBar.style.width = width;
                            }, 200);
                        }
                    }
                }
            });
        }, this.observerOptions);

        this.elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            this.observer.observe(element);
        });
    }
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimator();
});

// Parallax Effect for Hero Section
class ParallaxEffect {
    constructor() {
        this.heroSection = document.querySelector('.hero');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            
            if (this.heroSection && scrolled < window.innerHeight) {
                this.heroSection.style.transform = `translateY(${parallax}px)`;
            }
        });
    }
}

// Initialize parallax effect
document.addEventListener('DOMContentLoaded', () => {
    new ParallaxEffect();
});

// Cursor Trail Effect (optional enhancement)
class CursorTrail {
    constructor() {
        this.cursors = [];
        this.cursorCount = 5;
        this.init();
    }

    init() {
        // Only enable on desktop
        if (window.innerWidth > 768) {
            this.createCursors();
            this.addEventListeners();
        }
    }

    createCursors() {
        for (let i = 0; i < this.cursorCount; i++) {
            const cursor = document.createElement('div');
            cursor.className = 'cursor-trail';
            cursor.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: var(--primary-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            document.body.appendChild(cursor);
            this.cursors.push(cursor);
        }
    }

    addEventListeners() {
        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animateCursors = () => {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;

            this.cursors.forEach((cursor, index) => {
                const delay = index * 0.02;
                const x = cursorX + (mouseX - cursorX) * delay;
                const y = cursorY + (mouseY - cursorY) * delay;
                
                cursor.style.left = x + 'px';
                cursor.style.top = y + 'px';
                cursor.style.opacity = 1 - (index * 0.2);
            });

            requestAnimationFrame(animateCursors);
        };

        animateCursors();
    }
}

// Initialize cursor trail (optional - comment out if not desired)
// document.addEventListener('DOMContentLoaded', () => {
//     new CursorTrail();
// });

// Loading Screen
class LoadingScreen {
    constructor() {
        this.loader = document.createElement('div');
        this.loader.className = 'loading-screen';
        this.loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            transition: opacity 0.5s ease-out;
        `;
        
        this.loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-logo">AX</div>
                <div class="loader-bar"></div>
            </div>
        `;
        
        this.addStyles();
        this.init();
    }

    addStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .loader-content {
                text-align: center;
            }
            
            .loader-logo {
                font-size: 3rem;
                font-weight: 700;
                color: var(--primary-color);
                margin-bottom: 2rem;
                animation: pulse 1.5s ease-in-out infinite;
            }
            
            .loader-bar {
                width: 200px;
                height: 4px;
                background: var(--bg-secondary);
                border-radius: 2px;
                overflow: hidden;
            }
            
            .loader-bar::after {
                content: '';
                display: block;
                width: 50%;
                height: 100%;
                background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-light) 100%);
                border-radius: 2px;
                animation: loading 1.5s ease-in-out infinite;
            }
            
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
            
            @keyframes loading {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(200%); }
            }
        `;
        document.head.appendChild(styles);
    }

    init() {
        document.body.appendChild(this.loader);
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.loader.style.opacity = '0';
                setTimeout(() => {
                    this.loader.remove();
                }, 500);
            }, 1000);
        });
    }
}

// Initialize loading screen
document.addEventListener('DOMContentLoaded', () => {
    new LoadingScreen();
});

// Utility Functions
const utils = {
    // Debounce function for performance optimization
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for scroll events
    throttle: (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Check if element is in viewport
    isInViewport: (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};

// Performance optimization for scroll events
window.addEventListener('scroll', utils.throttle(() => {
    // Scroll-based animations and effects
}, 16)); // 60fps

// Export for potential external use
window.PortfolioApp = {
    TypeWriter,
    FormValidator,
    ScrollAnimator,
    ParallaxEffect,
    CursorTrail,
    LoadingScreen,
    utils
};
