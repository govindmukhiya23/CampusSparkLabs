/**
 * CampusSparkLabs - Production JavaScript
 * Enhanced with form validation, accessibility, and performance optimizations
 */

(function() {
    'use strict';

    // ========================================
    // DOM Elements
    // ========================================
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const contactForm = document.getElementById('contactForm');
    const yearSpan = document.getElementById('year');
    
    // ========================================
    // Mobile Menu Toggle
    // ========================================
    function toggleMenu() {
        const isOpen = mobileMenu.classList.toggle('open');
        
        // Update ARIA attributes
        menuToggle.setAttribute('aria-expanded', isOpen);
        mobileMenu.setAttribute('aria-hidden', !isOpen);
        
        // Change icon
        menuIcon.setAttribute('icon', isOpen ? 'solar:close-circle-linear' : 'solar:hamburger-menu-linear');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    // Close mobile menu when clicking a link
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
            toggleMenu();
        }
    });

    // ========================================
    // Navbar Scroll Effect
    // ========================================
    let lastScrollY = 0;
    let ticking = false;

    function updateNavbar() {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollY = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });

    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-card, .portfolio-item, .about-value-card, .team-card, .pricing-card, .glass-card, .problem-card, .feature-card, .how-step, .usecase-card, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add visible class styles
    const style = document.createElement('style');
    style.textContent = `
        .service-card.visible, 
        .portfolio-item.visible, 
        .about-value-card.visible, 
        .team-card.visible,
        .pricing-card.visible,
        .glass-card.visible,
        .problem-card.visible,
        .feature-card.visible,
        .how-step.visible,
        .usecase-card.visible,
        .testimonial-card.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // ========================================
    // Form Validation
    // ========================================
    const validationRules = {
        name: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s'-]+$/,
            messages: {
                required: 'Please enter your name',
                minLength: 'Name must be at least 2 characters',
                pattern: 'Please enter a valid name'
            }
        },
        phone: {
            required: true,
            pattern: /^[0-9]{10}$/,
            messages: {
                required: 'Please enter your phone number',
                pattern: 'Please enter a valid 10-digit phone number'
            }
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            messages: {
                required: 'Please enter your email',
                pattern: 'Please enter a valid email address'
            }
        },
        institution: {
            required: true,
            minLength: 3,
            messages: {
                required: 'Please enter your institution name',
                minLength: 'Institution name must be at least 3 characters'
            }
        },
        students: {
            required: true,
            messages: {
                required: 'Please select the number of students'
            }
        },
        role: {
            required: true,
            messages: {
                required: 'Please select your role'
            }
        },
        service: {
            required: true,
            messages: {
                required: 'Please select a service'
            }
        },
        message: {
            required: true,
            minLength: 10,
            messages: {
                required: 'Please enter your message',
                minLength: 'Message must be at least 10 characters'
            }
        }
    };

    function validateField(field) {
        const name = field.name;
        const value = field.value.trim();
        const rules = validationRules[name];
        const errorSpan = field.parentElement.querySelector('.form-error');
        
        if (!rules) return true;
        
        let isValid = true;
        let errorMessage = '';
        
        // Required check
        if (rules.required && !value) {
            isValid = false;
            errorMessage = rules.messages.required;
        }
        // Min length check
        else if (rules.minLength && value.length < rules.minLength) {
            isValid = false;
            errorMessage = rules.messages.minLength;
        }
        // Pattern check
        else if (rules.pattern && value && !rules.pattern.test(value)) {
            isValid = false;
            errorMessage = rules.messages.pattern;
        }
        
        // Update UI
        if (isValid) {
            field.classList.remove('error');
            if (errorSpan) errorSpan.textContent = '';
        } else {
            field.classList.add('error');
            if (errorSpan) errorSpan.textContent = errorMessage;
        }
        
        return isValid;
    }

    function validateForm(form) {
        const fields = form.querySelectorAll('input, select, textarea');
        let isFormValid = true;
        
        fields.forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            }
        });
        
        return isFormValid;
    }

    if (contactForm) {
        // Real-time validation on blur
        contactForm.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.classList.contains('error')) {
                    validateField(field);
                }
            });
        });

        // Form submission
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.contact-submit');
            const formStatus = contactForm.querySelector('.form-status');
            
            // Validate all fields
            if (!validateForm(contactForm)) {
                // Focus first invalid field
                const firstError = contactForm.querySelector('.error');
                if (firstError) firstError.focus();
                return;
            }
            
            // Disable button and show loading
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span>';
            formStatus.textContent = '';
            formStatus.className = 'form-status';
            
            // Collect form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            // Simulate form submission (replace with actual API call)
            try {
                // Simulate API delay
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Success - In production, send to your backend
                console.log('Form data:', data);
                
                formStatus.textContent = '✓ Message sent successfully! We\'ll get back to you soon.';
                formStatus.classList.add('success');
                contactForm.reset();
                
                // Reset validation states
                contactForm.querySelectorAll('input, select, textarea').forEach(field => {
                    field.classList.remove('error');
                });
                
            } catch (error) {
                console.error('Form submission error:', error);
                formStatus.textContent = '✕ Something went wrong. Please try again or contact us directly.';
                formStatus.classList.add('error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Message</span><iconify-icon icon="solar:arrow-right-linear"></iconify-icon>';
            }
        });
    }

    // ========================================
    // Dynamic Year
    // ========================================
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ========================================
    // Parallax Effect for Blobs (Performance Optimized)
    // ========================================
    const blobs = document.querySelectorAll('.blob');
    let mouseX = 0, mouseY = 0;
    let blobX = 0, blobY = 0;
    
    if (blobs.length > 0 && window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 30;
        }, { passive: true });

        function animateBlobs() {
            // Smooth interpolation
            blobX += (mouseX - blobX) * 0.05;
            blobY += (mouseY - blobY) * 0.05;
            
            blobs.forEach((blob, index) => {
                const factor = (index + 1) * 0.5;
                blob.style.transform = `translate(${blobX * factor}px, ${blobY * factor}px)`;
            });
            
            requestAnimationFrame(animateBlobs);
        }
        
        animateBlobs();
    }

    // ========================================
    // Service Card Hover Effects
    // ========================================
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            const glow = this.querySelector('.service-card-glow');
            if (glow) {
                glow.style.opacity = '1';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const glow = this.querySelector('.service-card-glow');
            if (glow) {
                glow.style.opacity = '0.5';
            }
        });
    });

    // ========================================
    // Lazy Load Images
    // ========================================
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports native lazy loading
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            img.src = img.src;
        });
    } else {
        // Fallback for older browsers
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ========================================
    // Keyboard Navigation Enhancements
    // ========================================
    document.querySelectorAll('.nav-link, .btn-primary, .btn-secondary, .service-card, .pricing-card').forEach(el => {
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                if (el.tagName === 'A') return; // Links handle this natively
                e.preventDefault();
                el.click();
            }
        });
    });

    // ========================================
    // Print Styles - Hide unnecessary elements
    // ========================================
    window.addEventListener('beforeprint', () => {
        document.querySelectorAll('.ambient-bg, .whatsapp-float, .navbar').forEach(el => {
            el.style.display = 'none';
        });
    });

    window.addEventListener('afterprint', () => {
        document.querySelectorAll('.ambient-bg, .whatsapp-float, .navbar').forEach(el => {
            el.style.display = '';
        });
    });

    // ========================================
    // Console Branding
    // ========================================
    console.log(
        '%c🚀 CampusSparkLabs',
        'color: #6366f1; font-size: 24px; font-weight: bold;'
    );
    console.log(
        '%cBuilding the future of campus technology',
        'color: #9ca3af; font-size: 14px;'
    );
    console.log(
        '%cInterested in working with us? Visit https://campusspark.in/contact',
        'color: #10b981; font-size: 12px;'
    );

})();
