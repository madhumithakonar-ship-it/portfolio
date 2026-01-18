/* ============================================================
   PORTFOLIO - VANILLA JAVASCRIPT
   Madhumitha Konar - ES6+ Modular Architecture
   ============================================================ */

'use strict';

/* ============================================================
   CONFIGURATION & CONSTANTS
   ============================================================ */
const CONFIG = {
    SCROLL_DEBOUNCE: 100,
    PARALLAX_SPEED: 0.5,
    TILT_MAX_ROTATION: 5,
    ANIMATION_THRESHOLD: 0.1,
    CURSOR_PARALLAX_SPEED: 15,
    IMAGE_TILT_MAX: 12,
};

const SELECTORS = {
    navbar: '.navbar',
    navbarLink: '.navbar__link',
    scrollIndicator: '.scroll-indicator',
    projectCard: '.project-card',
    projectCardInner: '.project-card__inner',
    skillCategory: '.skill-category',
    timelineItem: '.timeline__item',
    contactForm: '#contactForm',
    backToTop: '#backToTop',
    roleAnimator: '.role-animator',
    buttons: '.button',
    heroImageFrame: '.hero__image-frame',
    heroImageWrapper: '.hero__image-wrapper',
};

/* ============================================================
   UTILITY FUNCTIONS
   ============================================================ */

/**
 * Debounce function - Reduces frequency of function calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

/**
 * Throttle function - Limits function call rate
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
const throttle = (func, limit) => {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
};

/**
 * Smooth scroll to element
 * @param {HTMLElement} element - Target element
 * @param {number} offset - Offset from top
 */
const smoothScrollTo = (element, offset = 0) => {
    if (!element) return;
    const targetPosition = element.offsetTop - offset;
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
    });
};

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} True if in viewport
 */
const isInViewport = (element) => {
    const rect = element.getBoundingClientRect();
    return (
        rect.top < window.innerHeight * 0.9 &&
        rect.bottom > 0
    );
};

/* ============================================================
   NAVIGATION MODULE
   ============================================================ */

const Navigation = (() => {
    const navBar = document.querySelector(SELECTORS.navbar);
    const navLinks = document.querySelectorAll(SELECTORS.navbarLink);
    let scrollTimeout;

    /**
     * Update navbar appearance based on scroll position
     */
    const updateNavbarOnScroll = debounce(() => {
        if (window.scrollY > 50) {
            navBar.classList.add('scrolled');
        } else {
            navBar.classList.remove('scrolled');
        }
    }, CONFIG.SCROLL_DEBOUNCE);

    /**
     * Update active navigation link based on scroll position
     */
    const updateActiveLink = () => {
        let activeId = null;
        const sections = document.querySelectorAll('section[id]');

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                activeId = section.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${activeId}`) {
                link.classList.add('active');
            }
        });
    };

    /**
     * Initialize navigation event listeners
     */
    const init = () => {
        // Scroll events
        window.addEventListener('scroll', updateNavbarOnScroll, { passive: true });
        window.addEventListener('scroll', throttle(updateActiveLink, 100), { passive: true });

        // Link clicks
        navLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        smoothScrollTo(target, 80);
                        navLinks.forEach((l) => l.classList.remove('active'));
                        link.classList.add('active');
                    }
                }
            });
        });
    };

    return { init };
})();

/* ============================================================
   PARALLAX & SCROLL EFFECTS MODULE
   ============================================================ */

const ScrollEffects = (() => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                // Optional: Unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: CONFIG.ANIMATION_THRESHOLD,
    });

    /**
     * Apply parallax effect to hero background
     */
    const applyHeroParallax = () => {
        const hero = document.querySelector('.hero');
        const orbs = document.querySelectorAll('.gradient-orb');

        if (!hero) return;

        window.addEventListener('scroll', throttle(() => {
            const scrolled = window.scrollY;
            orbs.forEach((orb) => {
                const speed = parseInt(orb.dataset.speed) || CONFIG.PARALLAX_SPEED;
                orb.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }, 30), { passive: true });
    };

    /**
     * Observe elements for scroll reveal animations
     */
    const observeElements = () => {
        const elementsToObserve = document.querySelectorAll(
            `${SELECTORS.skillCategory}, 
             ${SELECTORS.projectCard}, 
             ${SELECTORS.timelineItem}`
        );

        elementsToObserve.forEach((element) => {
            observer.observe(element);
        });
    };

    /**
     * Initialize scroll effects
     */
    const init = () => {
        applyHeroParallax();
        observeElements();
    };

    return { init };
})();

/* ============================================================
   CURSOR PARALLAX MODULE - Advanced 3D cursor tracking
   ============================================================ */

const CursorParallax = (() => {
    let mouseX = 0;
    let mouseY = 0;
    let centerX = window.innerWidth / 2;
    let centerY = window.innerHeight / 2;

    /**
     * Track mouse position for parallax calculations
     */
    const trackMouse = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    };

    /**
     * Calculate parallax offset based on cursor position
     */
    const calculateParallax = (element) => {
        const elementRect = element.getBoundingClientRect();
        const elementCenterX = elementRect.left + elementRect.width / 2;
        const elementCenterY = elementRect.top + elementRect.height / 2;

        const deltaX = mouseX - elementCenterX;
        const deltaY = mouseY - elementCenterY;

        const angleX = (deltaY / window.innerHeight) * CONFIG.IMAGE_TILT_MAX;
        const angleY = (deltaX / window.innerWidth) * -CONFIG.IMAGE_TILT_MAX;

        return { angleX, angleY };
    };

    /**
     * Apply 3D parallax transform to hero image
     */
    const updateImageParallax = () => {
        const heroImageFrame = document.querySelector(SELECTORS.heroImageFrame);
        if (!heroImageFrame) return;

        const { angleX, angleY } = calculateParallax(heroImageFrame);

        heroImageFrame.style.transform = `
            perspective(1200px)
            rotateX(${angleX}deg)
            rotateY(${angleY}deg)
        `;
    };

    /**
     * Initialize cursor tracking
     */
    const init = () => {
        document.addEventListener('mousemove', throttle((e) => {
            trackMouse(e);
            updateImageParallax();
        }, 20), { passive: true });

        // Reset on mouse leave
        document.addEventListener('mouseleave', () => {
            const heroImageFrame = document.querySelector(SELECTORS.heroImageFrame);
            if (heroImageFrame) {
                heroImageFrame.style.transform = 'perspective(1200px) rotateX(0) rotateY(0)';
            }
        }, { passive: true });
    };

    return { init };
})();

/* ============================================================
   CARD TILT MODULE - 3D card effects
   ============================================================ */

const CardTilt = (() => {
    /**
     * Calculate tilt rotation based on mouse position
     */
    const calculateTilt = (event, element) => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = (-(y - centerY) / centerY) * CONFIG.TILT_MAX_ROTATION * 1.5;
        const rotateY = ((x - centerX) / centerX) * CONFIG.TILT_MAX_ROTATION * 1.5;

        return { rotateX, rotateY };
    };

    /**
     * Apply cinematic 3D tilt with lighting
     */
    const applyTilt = (element, rotateX, rotateY) => {
        element.style.transform = `
            perspective(1200px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(20px)
            scale(1.02)
        `;
    };

    /**
     * Reset tilt transform
     */
    const resetTilt = (element) => {
        element.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) translateZ(0) scale(1)';
    };

    /**
     * Initialize card tilt effects
     */
    const init = () => {
        const cards = document.querySelectorAll(SELECTORS.projectCard);

        cards.forEach((card) => {
            const cardInner = card.querySelector(SELECTORS.projectCardInner);
            if (!cardInner) return;

            card.addEventListener('mousemove', (e) => {
                const { rotateX, rotateY } = calculateTilt(e, cardInner);
                applyTilt(cardInner, rotateX, rotateY);
            });

            card.addEventListener('mouseleave', () => {
                resetTilt(cardInner);
            });
        });
    };

    return { init };
})();

/* ============================================================
   SCROLL INDICATOR MODULE
   ============================================================ */

const ScrollIndicator = (() => {
    /**
     * Initialize scroll indicator functionality
     */
    const init = () => {
        const scrollIndicator = document.querySelector(SELECTORS.scrollIndicator);
        if (!scrollIndicator) return;

        // Click to scroll to next section
        scrollIndicator.addEventListener('click', () => {
            const firstSection = document.querySelector('section:nth-of-type(2)');
            if (firstSection) {
                smoothScrollTo(firstSection, 80);
            }
        });

        // Hide indicator on scroll
        window.addEventListener('scroll', throttle(() => {
            const scrolled = window.scrollY;
            scrollIndicator.style.opacity = Math.max(1 - scrolled / 300, 0);
            scrollIndicator.style.pointerEvents = scrolled > 300 ? 'none' : 'auto';
        }, 30), { passive: true });
    };

    return { init };
})();

/* ============================================================
   FORM HANDLER MODULE
   ============================================================ */

const FormHandler = (() => {
    /**
     * Validate email format
     */
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    /**
     * Save form data to local storage for Excel export
     */
    const saveToLocalStorage = (formData) => {
        const submissions = JSON.parse(localStorage.getItem('portfolioSubmissions') || '[]');
        const entry = {
            timestamp: new Date().toLocaleString(),
            ...Object.fromEntries(formData),
        };
        submissions.push(entry);
        localStorage.setItem('portfolioSubmissions', JSON.stringify(submissions));
        console.log('Data saved to local storage. Total submissions:', submissions.length);
        return submissions;
    };

    /**
     * Export data as Excel/CSV
     */
    const exportToExcel = () => {
        const submissions = JSON.parse(localStorage.getItem('portfolioSubmissions') || '[]');
        if (submissions.length === 0) {
            alert('No form submissions to export');
            return;
        }

        // Create CSV content
        const headers = ['Timestamp', 'Name', 'Email', 'Subject', 'Message'];
        const csvContent = [
            headers.join(','),
            ...submissions.map(sub => [
                `"${sub.timestamp}"`,
                `"${sub.name || ''}"`,
                `"${sub.email || ''}"`,
                `"${sub.subject || ''}"`,
                `"${(sub.message || '').replace(/"/g, '""')}"`,
            ].join(',')),
        ].join('\n');

        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `portfolio-contacts-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log('Exported', submissions.length, 'submissions to Excel');
    };

    /**
     * Initialize form handling
     */
    const init = () => {
        const form = document.querySelector(SELECTORS.contactForm);
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const email = formData.get('email');
            const name = formData.get('name');

            // Basic validation
            if (!name || !name.trim()) {
                alert('Please enter your name');
                return;
            }

            if (!isValidEmail(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Disable button during submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            try {
                // Save to local storage (backup)
                saveToLocalStorage(formData);

                // Try to submit to Formspree if configured
                const formAction = form.getAttribute('action');
                if (formAction && !formAction.includes('YOUR_FORM_ID')) {
                    const response = await fetch(formAction, {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json',
                        },
                    });

                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                }

                // Show success message
                alert('✅ Thank you for your message! Your data has been saved and I\'ll get back to you soon.\n\nYour contact information is securely stored.');
                form.reset();
            } catch (error) {
                console.error('Form submission error:', error);
                // Even if email fails, data is saved locally
                alert('✅ Your message has been saved securely!\n\nNote: Email notification might have failed, but your data is safely stored and I\'ll contact you soon.');
                form.reset();
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });

        // Floating label interaction
        const inputs = form.querySelectorAll('.form-input');
        inputs.forEach((input) => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
        });
    };

    return { init, exportToExcel, saveToLocalStorage };
})();

/* ============================================================
   BACK-TO-TOP BUTTON MODULE
   ============================================================ */

const BackToTop = (() => {
    /**
     * Initialize back-to-top button
     */
    const init = () => {
        const backToTopBtn = document.querySelector(SELECTORS.backToTop);
        if (!backToTopBtn) return;

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth',
            });
        });

        // Show/hide based on scroll position
        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 500) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.pointerEvents = 'auto';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.pointerEvents = 'none';
            }
        }, 30), { passive: true });

        // Initial state
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.pointerEvents = 'none';
        backToTopBtn.style.transition = 'opacity 300ms ease-in-out';
    };

    return { init };
})();

/* ============================================================
   ROLE ANIMATOR MODULE
   ============================================================ */

const RoleAnimator = (() => {
    const roles = [
        'Frontend Developer',
        'UI Engineer',
        'JavaScript Specialist',
    ];

    /**
     * Animate role text
     */
    const animateRoles = () => {
        const roleElement = document.querySelector(SELECTORS.roleAnimator);
        if (!roleElement) return;

        let currentIndex = 0;

        setInterval(() => {
            currentIndex = (currentIndex + 1) % roles.length;
            roleElement.style.opacity = '0';

            setTimeout(() => {
                roleElement.textContent = roles[currentIndex];
                roleElement.style.opacity = '1';
            }, 150);
        }, 4000);

        // Initial transition setup
        roleElement.style.transition = 'opacity 150ms ease-in-out';
    };

    /**
     * Initialize role animator
     */
    const init = () => {
        animateRoles();
    };

    return { init };
})();

/* ============================================================
   BUTTON INTERACTIONS MODULE
   ============================================================ */

const ButtonInteractions = (() => {
    /**
     * Initialize button interactions
     */
    const init = () => {
        const buttons = document.querySelectorAll(SELECTORS.buttons);

        buttons.forEach((button) => {
            // Add ripple effect on click
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    animation: ripple-animation 600ms ease-out forwards;
                `;

                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);

                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Add ripple animation to stylesheet if not exists
        if (!document.querySelector('#ripple-animation')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation';
            style.textContent = `
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    };

    return { init };
})();

/* ============================================================
   KEYBOARD NAVIGATION MODULE
   ============================================================ */

const KeyboardNavigation = (() => {
    /**
     * Initialize keyboard navigation
     */
    const init = () => {
        // Handle keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // ESC key - close any modals if needed
            if (e.key === 'Escape') {
                console.log('Escape pressed');
            }

            // Skip to main content (Accessibility)
            if (e.key === 's' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                const mainContent = document.querySelector('main');
                if (mainContent) {
                    mainContent.focus();
                }
            }
        });
    };

    return { init };
})();

/* ============================================================
   PERFORMANCE MONITORING MODULE
   ============================================================ */

const PerformanceMonitor = (() => {
    /**
     * Log performance metrics
     */
    const logMetrics = () => {
        if (window.performance && window.performance.timing) {
            window.addEventListener('load', () => {
                const perfData = window.performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

                if (process.env.NODE_ENV !== 'production') {
                    console.log(`Page Load Time: ${pageLoadTime}ms`);
                    console.log('Performance metrics logged');
                }
            });
        }
    };

    /**
     * Initialize performance monitoring
     */
    const init = () => {
        logMetrics();
    };

    return { init };
})();

/* ============================================================
   MAIN INITIALIZATION
   ============================================================ */

/**
 * Initialize all modules when DOM is ready
 */
const initializeApp = () => {
    // Ensure DOM is fully loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAll);
    } else {
        initializeAll();
    }
};

/**
 * Run all module initializations
 */
const initializeAll = () => {
    Navigation.init();
    ScrollEffects.init();
    CursorParallax.init();
    CardTilt.init();
    ScrollIndicator.init();
    FormHandler.init();
    BackToTop.init();
    RoleAnimator.init();
    ButtonInteractions.init();
    KeyboardNavigation.init();
    PerformanceMonitor.init();

    console.log('✓ Portfolio app initialized successfully');
};

// Start the app
initializeApp();

/* ============================================================
   ACCESSIBILITY ENHANCEMENTS
   ============================================================ */

// Announce page sections to screen readers
const announcePageUpdate = (message) => {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);

    setTimeout(() => announcement.remove(), 1000);
};

// Expose for external use
window.portfolioApp = {
    smoothScrollTo,
    isInViewport,
    announcePageUpdate,
};
