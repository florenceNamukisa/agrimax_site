// script.js - Main JavaScript for Agrimax Valleys Website

document.addEventListener('DOMContentLoaded', function () {
    // Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Transform hamburger to X
            const spans = hamburger.querySelectorAll('span');
            if (hamburger.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(8px, -6px)';
                hamburger.setAttribute('aria-expanded', 'true');
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');

                // Reset hamburger icon
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (event) => {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);

            if (!isClickInsideMenu && !isClickOnHamburger && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');

                // Reset hamburger icon
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Sticky Navigation
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.padding = '10px 0';
                navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.padding = '20px 0';
                navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            }

            // Update active nav link based on scroll position
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');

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
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }

    // Hero Slider Functionality
    const heroSlider = document.getElementById('heroSlider');
    const sliderControls = document.getElementById('sliderControls');

    if (heroSlider && sliderControls) {
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        const slideInterval = 3000; // 3 seconds
        let slideTimer;

        function showSlide(n) {
            // Reset all slides
            slides.forEach(slide => {
                slide.classList.remove('active');
                slide.setAttribute('aria-hidden', 'true');
            });
            dots.forEach(dot => {
                dot.classList.remove('active');
                dot.setAttribute('aria-current', 'false');
            });

            // Show current slide
            currentSlide = (n + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
            slides[currentSlide].setAttribute('aria-hidden', 'false');
            dots[currentSlide].classList.add('active');
            dots[currentSlide].setAttribute('aria-current', 'true');
        }

        function nextSlide() {
            showSlide(currentSlide + 1);
        }

        function startSlider() {
            slideTimer = setInterval(nextSlide, slideInterval);
        }

        function stopSlider() {
            clearInterval(slideTimer);
        }

        // Initialize slider
        showSlide(0);
        startSlider();

        // Pause auto slide on hover and focus
        heroSlider.addEventListener('mouseenter', stopSlider);
        heroSlider.addEventListener('mouseleave', startSlider);

        // Pause on focus for accessibility
        heroSlider.addEventListener('focusin', stopSlider);
        heroSlider.addEventListener('focusout', startSlider);

        // Dot controls
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                stopSlider();
                showSlide(index);
                startSlider();
            });

            // Keyboard navigation for dots
            dot.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    stopSlider();
                    showSlide(index);
                    startSlider();
                }
            });
        });

        // Keyboard navigation for slider
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                stopSlider();
                showSlide(currentSlide - 1);
                startSlider();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                stopSlider();
                showSlide(currentSlide + 1);
                startSlider();
            }
        });
    }

    // Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Email validation function
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // Phone validation function
        function isValidPhone(phone) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            return phoneRegex.test(phone);
        }

        // Show error function
        function showError(input, message) {
            const formGroup = input.closest('.form-group');
            formGroup.classList.add('error');

            // Update error message
            const errorMessage = formGroup.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.textContent = message;
            }

            // Focus on the first error
            if (!contactForm.querySelector('.form-group.error:first-child')) {
                input.focus();
            }
        }

        // Clear error function
        function clearError(input) {
            const formGroup = input.closest('.form-group');
            formGroup.classList.remove('error');
        }

        // Real-time validation for inputs
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function () {
                validateField(this);
            });

            input.addEventListener('input', function () {
                clearError(this);
            });
        });

        // Validate individual field
        function validateField(field) {
            const value = field.value.trim();

            switch (field.id) {
                case 'name':
                    if (!value) {
                        showError(field, 'Name is required');
                        return false;
                    }
                    break;

                case 'email':
                    if (!value) {
                        showError(field, 'Email is required');
                        return false;
                    } else if (!isValidEmail(value)) {
                        showError(field, 'Please enter a valid email address');
                        return false;
                    }
                    break;

                case 'phone':
                    if (value && !isValidPhone(value)) {
                        showError(field, 'Please enter a valid phone number');
                        return false;
                    }
                    break;

                case 'subject':
                    if (!value) {
                        showError(field, 'Subject is required');
                        return false;
                    }
                    break;

                case 'message':
                    if (!value) {
                        showError(field, 'Message is required');
                        return false;
                    } else if (value.length < 10) {
                        showError(field, 'Message must be at least 10 characters');
                        return false;
                    }
                    break;
            }

            return true;
        }

        // Form submission
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;
            const formData = {};

            // Validate all fields
            formInputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }

                // Collect form data
                if (input.type !== 'submit') {
                    formData[input.id] = input.value.trim();
                }
            });

            // If form is valid, show success message
            if (isValid) {
                // Create success message
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.setAttribute('role', 'alert');
                successMessage.innerHTML = `
                    <div style="background-color: #d4edda; color: #155724; padding: 15px; border-radius: 10px; margin-top: 20px; display: flex; align-items: center; gap: 10px;">
                        <i class="fas fa-check-circle" style="font-size: 20px;" aria-hidden="true"></i>
                        <span>Thank you for your message, ${formData.name || ''}! We will get back to you soon.</span>
                    </div>
                `;

                // Insert before submit button
                const submitButton = contactForm.querySelector('.btn');
                const existingMessage = contactForm.querySelector('.success-message');
                if (existingMessage) {
                    existingMessage.remove();
                }
                contactForm.insertBefore(successMessage, submitButton.nextSibling);

                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                // In a real implementation, you would send the form data to a server here
                console.log('Form data:', formData);

                // Reset form
                contactForm.reset();

                // Remove success message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            } else {
                // Focus on first error
                const firstError = contactForm.querySelector('.form-group.error input, .form-group.error textarea');
                if (firstError) {
                    firstError.focus();
                }
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');

                    // Reset hamburger icon
                    const spans = hamburger.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                    hamburger.setAttribute('aria-expanded', 'false');
                }

                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });

                // Update URL without page reload
                history.pushState(null, null, targetId);
            }
        });
    });

    // Set current year in footer
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }

    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.opacity = '1';
                    img.style.transform = 'translateY(0)';
                    imageObserver.unobserve(img);
                }
            });
        });

        // Observe images for lazy loading
        document.querySelectorAll('.service-img').forEach(img => {
            img.style.opacity = '0';
            img.style.transform = 'translateY(20px)';
            img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            imageObserver.observe(img);
        });
    }

    // Add loading state to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
            if (this.type === 'submit' || this.getAttribute('href') === '#') {
                // For demo purposes, add a loading state
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                this.disabled = true;

                // Reset after 2 seconds for demo
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, 2000);
            }
        });
    });

    // Add animation on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.about-card, .service-card, .brand-card, .impact-content');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Set initial state for animated elements
    const animatedElements = document.querySelectorAll('.about-card, .service-card, .brand-card, .impact-content');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    // Run animation on scroll
    window.addEventListener('scroll', animateOnScroll);

    // Run once on page load
    setTimeout(animateOnScroll, 100);

    // Handle page load with hash in URL
    if (window.location.hash) {
        const targetElement = document.querySelector(window.location.hash);
        if (targetElement) {
            setTimeout(() => {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }, 100);
        }
    }

    // Impact Card Modal Functionality
    const cardData = {
        gap: {
            title: 'GAP (Growth Accelerator Program)',
            description: 'In partnership with our stakeholders, we run an annual agri-innovation program whose focus is to support the commercialization of local small scale farmers that are technically doing the best on the ground and to stimulate a culture of innovation and growth thinking in a bid to contribute to the country\'s socio-economic development. GAP supports individuals and groups to grow and expand their Agri ideas, enterprises and projects.'
        },
        sib: {
            title: 'SIB Camp (Startup Inception Boot Camp)',
            description: 'In partnership and with support from our partners we Support Agricultural Revitalization and Transformation initiatives by offering state of the art business thinking training and a perspective to food production.\n\nThe camp is intended to offer access to affordable training, guidance and linkages for agricultural value adding projects across the country through provision of Business Development Services and seed capital in the form of concessional loans, grants and partial guarantees from the government and other stake holders.\n\nSIB Camp is expected to contribute an increased passion and involvement of the youth into agriculture and enhanced household livelihoods.'
        },
        cooperative: {
            title: 'The Cooperative',
            description: 'We adopt the concept of agri commercialization and innovation through creating an entrepreneurial environment that allows agri enthusiasts\' creativity to develop, test and grow new business ideas outside of the traditional farming processes and deliverables by association model. \'The Cooperative\' under the theme; "Driving Agri Socio-Economic wellbeing through unified Development model\'.\n\nThis Agri innovation & Thought association is aimed to show case an agri association management platform that sources thousands of economic and educational ideas whose impact is unrivaled in the formation of agri cooperatives that last.'
        }
    };

    const impactCards = document.querySelectorAll('.impact-card');
    const impactModal = document.getElementById('impactModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalClose = document.querySelector('.modal-close');

    // Open modal when card is clicked
    impactCards.forEach(card => {
        card.addEventListener('click', function () {
            const cardType = this.getAttribute('data-card');
            const data = cardData[cardType];

            if (data) {
                modalTitle.textContent = data.title;
                // Handle multi-line descriptions
                modalDescription.innerHTML = data.description.split('\n\n').map(p => `<p>${p}</p>`).join('');
                impactModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal when close button is clicked
    if (modalClose) {
        modalClose.addEventListener('click', function () {
            impactModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside the modal content
    impactModal.addEventListener('click', function (e) {
        if (e.target === impactModal) {
            impactModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && impactModal.classList.contains('active')) {
            impactModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// General Farming Modal Functions
function openGeneralFarmingModal(event) {
    event.preventDefault();
    const modal = document.getElementById('generalFarmingModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeGeneralFarmingModal() {
    const modal = document.getElementById('generalFarmingModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Generic Service Modal Function
function openServiceModal(service, event) {
    event.preventDefault();
    let modalId = '';

    if (service === 'coffee') {
        modalId = 'coffeeModal';
    } else if (service === 'agro') {
        modalId = 'agroModal';
    } else if (service === 'food') {
        modalId = 'foodModal';
    }

    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeServiceModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close Modal when clicking outside
document.addEventListener('click', function (event) {
    const modals = ['generalFarmingModal', 'coffeeModal', 'agroModal', 'foodModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (modal && event.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Close Modal with Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        const modals = ['generalFarmingModal', 'coffeeModal', 'agroModal', 'foodModal'];
        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (modal && modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// Form Validation
function validateContactForm(event) {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formMessage = document.getElementById('formMessage');

    let isValid = true;

    // Clear previous errors
    [nameInput.parentElement, emailInput.parentElement, messageInput.parentElement].forEach(el => {
        el.classList.remove('error');
    });

    // Validate Name
    if (nameInput.value.trim() === '') {
        nameInput.parentElement.classList.add('error');
        isValid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '' || !emailPattern.test(emailInput.value)) {
        emailInput.parentElement.classList.add('error');
        isValid = false;
    }

    // Validate Message
    if (messageInput.value.trim() === '') {
        messageInput.parentElement.classList.add('error');
        isValid = false;
    }

    if (!isValid) {
        formMessage.textContent = 'Please fill in all fields correctly';
        formMessage.className = 'form-message error';
        return false;
    }

    // Check reCAPTCHA
    /*
    const recaptchaResponse = grecaptcha.getResponse();
    if (recaptchaResponse.length === 0) {
        formMessage.textContent = 'Please complete the reCAPTCHA verification';
        formMessage.className = 'form-message error';
        return false;
    }
    */

    // If all validations pass
    // Show success message
    formMessage.textContent = '✓ Message sent successfully! We will get back to you shortly.';
    formMessage.className = 'form-message success';

    // Reset form
    document.getElementById('contactForm').reset();
    [nameInput.parentElement, emailInput.parentElement, messageInput.parentElement].forEach(el => {
        el.classList.remove('error');
    });
    grecaptcha.reset();
    updateSubmitButtonState();

    // Clear message after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
        formMessage.textContent = '';
    }, 5000);

    return false;
}

// Update submit button state based on form validity
function updateSubmitButtonState() {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = document.querySelector('.submit-btn');

    if (!submitBtn) return;

    const nameValid = nameInput.value.trim() !== '';
    const emailValid = emailInput.value.trim() !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
    const messageValid = messageInput.value.trim() !== '';

    if (nameValid && emailValid && messageValid) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

// Real-time validation
document.addEventListener('DOMContentLoaded', function () {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = document.querySelector('.submit-btn');

    if (submitBtn) {
        submitBtn.disabled = true;
    }

    if (nameInput) {
        nameInput.addEventListener('input', updateSubmitButtonState);
        nameInput.addEventListener('blur', function () {
            if (this.value.trim() === '') {
                this.parentElement.classList.add('error');
            } else {
                this.parentElement.classList.remove('error');
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('input', updateSubmitButtonState);
        emailInput.addEventListener('blur', function () {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value.trim() === '' || !emailPattern.test(this.value)) {
                this.parentElement.classList.add('error');
            } else {
                this.parentElement.classList.remove('error');
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener('input', updateSubmitButtonState);
        messageInput.addEventListener('blur', function () {
            if (this.value.trim() === '') {
                this.parentElement.classList.add('error');
            } else {
                this.parentElement.classList.remove('error');
            }
        });
    }
});
// Brands Slider Functionality
document.addEventListener('DOMContentLoaded', function () {
    const track = document.getElementById('brandsTrack');
    const prevBtn = document.getElementById('brandsPrevBtn');
    const nextBtn = document.getElementById('brandsNextBtn');
    const carousel = document.getElementById('brandsCarousel');

    if (!track || !prevBtn || !nextBtn || !carousel) return;

    let scrollPos = 0;
    const baseSpeed = 1; // Pixels per frame
    let currentSpeed = baseSpeed;
    let isHovering = false;
    let isFastForwarding = false;
    let isRewinding = false;
    let animationId;

    // Calculate content width (half of total track because of duplication)
    // We need to wait for images to load to get accurate width, or use scrollWidth
    // A safe bet is using scrollWidth / 2 assuming duplication is exact.

    function animate() {
        // Determine target speed based on state
        if (isFastForwarding) {
            currentSpeed = 8;
        } else if (isRewinding) {
            currentSpeed = -8;
        } else if (isHovering) {
            currentSpeed = 0;
        } else {
            currentSpeed = baseSpeed;
        }

        scrollPos += currentSpeed;

        // Looping logic
        // We assume the track contains exactly 2 sets of identical slides
        const totalWidth = track.scrollWidth;
        const halfWidth = totalWidth / 2;

        if (halfWidth > 0) { // Ensure we have width
            if (scrollPos >= halfWidth) {
                scrollPos -= halfWidth;
            } else if (scrollPos <= 0) {
                scrollPos += halfWidth;
            }
        }

        track.style.transform = `translateX(-${scrollPos}px)`;

        animationId = requestAnimationFrame(animate);
    }

    // Start animation
    animationId = requestAnimationFrame(animate);

    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        isHovering = true;
    });

    carousel.addEventListener('mouseleave', () => {
        isHovering = false;
    });

    // Navigation Buttons (Fast Forward / Rewind)

    // Next Button
    nextBtn.addEventListener('mousedown', () => {
        isFastForwarding = true;
    });

    nextBtn.addEventListener('mouseup', () => {
        isFastForwarding = false;
    });

    nextBtn.addEventListener('mouseleave', () => {
        isFastForwarding = false;
    });

    // Touch support for mobile
    nextBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent ghost clicks
        isFastForwarding = true;
    });

    nextBtn.addEventListener('touchend', () => {
        isFastForwarding = false;
    });


    // Prev Button
    prevBtn.addEventListener('mousedown', () => {
        isRewinding = true;
    });

    prevBtn.addEventListener('mouseup', () => {
        isRewinding = false;
    });

    prevBtn.addEventListener('mouseleave', () => {
        isRewinding = false;
    });

    // Touch support for mobile
    prevBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        isRewinding = true;
    });

    prevBtn.addEventListener('touchend', () => {
        isRewinding = false;
    });
});

// Back to Top Button Functionality
document.addEventListener('DOMContentLoaded', function () {
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
