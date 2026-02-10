/**
 * Utsava Tours and Travels - Premium JavaScript
 * Author: AI Assistant
 * Version: 1.1
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // Add 'inner-page' class to body for all pages except homepage
    const currentPath = window.location.pathname;
    if (!currentPath.endsWith('/') && !currentPath.endsWith('index.html') && !currentPath.endsWith('index.htm')) {
        document.body.classList.add('inner-page');
    }
    
    // Handle preloader
    setupPreloader();
    
    // Initialize AOS animations
    initAOS();
    
    // Initialize Splide slider
    initSliders();
    
    // Initialize the current date for the booking form
    initDatepickers();
    
    // Mobile navigation toggle
    setupMobileNav();
    
    // Header scroll effect
    setupHeaderScroll();
    
    // Toggle return date based on trip type
    setupTripTypeToggle();
    
    // Back to top button
    setupBackToTop();
    
    // Form validation
    setupFormValidation();
    
    // Set up theme toggle (dark mode / light mode)
    setupThemeToggle();
    
    // Set up language selector
    setupLanguageSelector();
    
    // Set up form tabs switching - Initialize immediately
    setupFormTabs();
    
    // Initialize count-up statistics
    initCountUpStats();
    
    // Initialize video background adjustments
    adjustVideoBackground();
    
    // Initialize Hero Text Transitions
    initHeroTextTransitions();
    
    // Double check form tabs initialization after a short delay
    setTimeout(function() {
        setupFormTabs();
    }, 500);
});

// Ensure form tabs are set up even if other resources are still loading
window.addEventListener('load', function() {
    // Final check for form tabs after everything has loaded
    setupFormTabs();
    
    // Re-initialize mobile nav on window load to ensure it works
    setupMobileNav();
});

/**
 * Setup preloader animation and hide it when page is loaded
 */
function setupPreloader() {
    const preloader = document.querySelector('.premium-preloader');
    
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('hidden');
                
                setTimeout(function() {
                    preloader.style.display = 'none';
                }, 500);
            }, 2500); // Increased delay to show the premium animation fully
        });
    }
}

/**
 * Initialize AOS (Animate On Scroll) library
 */
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 50
        });
    }
}

/**
 * Initialize all sliders
 */
function initSliders() {
    // Hero slider - REMOVED
    /*
    const heroSlider = document.querySelector('.hero-slider');
    
    if (heroSlider && typeof Splide !== 'undefined') {
        new Splide('.hero-slider', {
            type: 'fade',
            rewind: true,
            autoplay: true,
            interval: 6000,
            speed: 1500,
            arrows: false,
            pagination: false,
            pauseOnHover: false
        }).mount();
    }
    */
    
    // Fleet slider
    const fleetSlider = document.querySelector('.fleet-slider');
    
    if (fleetSlider && typeof Splide !== 'undefined') {
        new Splide('.fleet-slider', {
            perPage: 3,
            gap: '2rem',
            pagination: true,
            arrows: true,
            rewind: true,
            breakpoints: {
                1200: {
                    perPage: 3,
                },
                992: {
                    perPage: 2,
                },
                768: {
                    perPage: 1,
                }
            }
        }).mount();
    }
    
    // Testimonials slider
    const testimonialSlider = document.querySelector('.testimonials-slider');
    
    if (testimonialSlider && typeof Splide !== 'undefined') {
        new Splide('.testimonials-slider', {
            perPage: 3,
            gap: '2rem',
            pagination: true,
            arrows: false,
            rewind: true,
            autoplay: true,
            interval: 5000,
            breakpoints: {
                1200: {
                    perPage: 3,
                },
                992: {
                    perPage: 2,
                },
                768: {
                    perPage: 1,
                }
            }
        }).mount();
    }
    
    adjustVideoBackground();
    
    // Initialize Hero Text Transitions
    initHeroTextTransitions();
    
    // Double check form tabs initialization after a short delay
    setTimeout(function() {
        setupFormTabs();
    }, 500);
}

/**
 * Initialize date pickers with current date as minimum
 */
function initDatepickers() {
    const today = new Date().toISOString().split('T')[0];
    const pickupDateInput = document.getElementById('pickup-date');
    const returnDateInput = document.getElementById('return-date');
    
    if (pickupDateInput) {
        pickupDateInput.min = today;
        pickupDateInput.value = today;
        
        // Add event listener to update return date min value
        pickupDateInput.addEventListener('change', function() {
            if (returnDateInput) {
                returnDateInput.min = this.value;
                
                // If return date is before pickup date, update it
                if (returnDateInput.value && returnDateInput.value < this.value) {
                    returnDateInput.value = this.value;
                }
            }
        });
    }
    
    if (returnDateInput) {
        returnDateInput.min = today;
    }
}

/**
 * Setup mobile navigation functionality
 */
function setupMobileNav() {
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const dropdowns = document.querySelectorAll('.dropdown');
    
    if (mobileToggle && mainNav) {
        // Remove any existing event listeners (to prevent duplicates)
        const oldToggle = mobileToggle.cloneNode(true);
        mobileToggle.parentNode.replaceChild(oldToggle, mobileToggle);
        
        // Add the click event listener to the new toggle
        oldToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('nav-open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            // Only proceed if the nav is open
            if (mainNav.classList.contains('active')) {
                // Check if click is outside both the nav and toggle button
                if (!mainNav.contains(e.target) && !oldToggle.contains(e.target)) {
                    oldToggle.classList.remove('active');
                    mainNav.classList.remove('active');
                    document.body.classList.remove('nav-open');
                }
            }
        });
        
        // Handle dropdowns in mobile menu
        if (dropdowns) {
            dropdowns.forEach(function(dropdown) {
                const dropdownLink = dropdown.querySelector('a');
                
                if (dropdownLink) {
                    dropdownLink.addEventListener('click', toggleDropdown);
                }
                
                function toggleDropdown(e) {
                    // Only handle dropdown toggle in mobile view
                    if (window.innerWidth <= 991.98) {
                        e.preventDefault();
                        dropdown.classList.toggle('active');
                    }
                }
            });
        }
    }
}

/**
 * Setup header scroll effect
 */
function setupHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

/**
 * Setup trip type toggle for return date field
 */
function setupTripTypeToggle() {
    const tripTypeSelect = document.getElementById('trip-type');
    const returnDateRow = document.querySelector('.return-date-row');
    
    if (tripTypeSelect && returnDateRow) {
        tripTypeSelect.addEventListener('change', function() {
            if (this.value === 'one-way') {
                returnDateRow.style.display = 'none';
            } else {
                returnDateRow.style.display = 'flex';
            }
        });
    }
}

/**
 * Setup back to top button
 */
function setupBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });
        
        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Sets up form validation and WhatsApp redirection for booking/contact forms.
 */
function setupFormValidation() {
    const formsToRedirect = document.querySelectorAll('.quick-booking-form, .contact-form'); // Select booking and contact forms

    formsToRedirect.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission (e.g., to Formspree)

            // Basic client-side validation (optional, but recommended)
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    // Add some visual feedback for invalid fields if needed
                    field.style.border = '1px solid red'; 
                } else {
                    field.style.border = ''; // Reset border
                }
            });

            if (!isValid) {
                alert('Please fill in all required fields.'); // Simple feedback
                return; // Stop if validation fails
            }
            
            // --- WhatsApp Redirection Logic ---
            const formData = new FormData(form);
            let message = "";

            // Determine message prefix based on form type
            if (form.classList.contains('contact-form')) {
                message = "Hello Utsava Travels, I have the following inquiry:\n\n";
            } else { // Assume booking form
                 message = "Hello Utsava Travels, I'd like to submit the following booking details:\n\n";
            }

            // Build message body from form data
            formData.forEach((value, key) => {
                // Format key names for better readability (e.g., 'pickup_location' -> 'Pickup Location')
                const formattedKey = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                if (value && value.trim()) { // Only include fields with non-empty values
                    message += `${formattedKey}: ${value.trim()}\n`;
                }
            });

            message += "\nPlease get back to me soon."; // Add a closing line

            // URL-encode the message
            const encodedMessage = encodeURIComponent(message);
            const whatsappNumber = "919482517199"; // Your WhatsApp number without '+' or spaces
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            // Open WhatsApp in a new tab/window
            window.open(whatsappURL, '_blank');

            // Optional: Reset the form after preparing the message
            // form.reset(); 
            // requiredFields.forEach(field => field.style.border = ''); // Reset validation styles

            // Optional: Give user feedback (though the redirect might be quick)
            // alert("Redirecting to WhatsApp with your booking details...");

        });
    });

    // Remove any existing simple validation logic if it conflicts
    // (Assuming the original setupFormValidation just added basic checks)
}

/**
 * Setup theme toggle functionality (Dark/Light mode)
 */
function setupThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    
    // Check for saved user preference in localStorage
    const savedTheme = localStorage.getItem('utsava-theme');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            // Toggle dark mode class on body
            body.classList.toggle('dark-mode');
            
            // Save user preference to localStorage
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('utsava-theme', 'dark');
            } else {
                localStorage.setItem('utsava-theme', 'light');
            }
        });
    }
}

/**
 * Setup language selector functionality
 */
function setupLanguageSelector() {
    const languageSelector = document.querySelector('.language-selector');
    const currentLang = languageSelector ? languageSelector.querySelector('.current-lang') : null;
    const langDropdown = languageSelector ? languageSelector.querySelector('.lang-dropdown') : null;
    const langOptions = languageSelector ? languageSelector.querySelectorAll('.lang-dropdown li') : [];
    
    // Toggle dropdown
    if (currentLang && langDropdown) {
        currentLang.addEventListener('click', function(e) {
            e.stopPropagation();
            languageSelector.classList.toggle('active');
        });
        
        // Close when clicking outside
        document.addEventListener('click', function() {
            languageSelector.classList.remove('active');
        });
        
        // Prevent closing when clicking inside dropdown
        langDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Language selection
    if (langOptions.length) {
        langOptions.forEach(option => {
            option.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                const langText = this.querySelector('span') ? this.querySelector('span').textContent : this.textContent;
                const langImg = this.querySelector('img').src;
                
                // Update active class
                langOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                
                // Update current language display
                if (currentLang) {
                    currentLang.querySelector('span').textContent = lang.toUpperCase();
                    currentLang.querySelector('img').src = langImg;
                }
                
                // Close dropdown
                languageSelector.classList.remove('active');
                
                // In a real implementation, you would switch the website language here
                // For demo purposes, we'll just save the preference
                localStorage.setItem('utsava-language', lang);
                
                // Example of language switching (would be more complex in real implementation)
                // document.documentElement.lang = lang;
            });
        });
    }
}

/**
 * Setup form tabs switching
 */
function setupFormTabs() {
    try {
        // More specific selectors to target only the booking form tabs
        const formTabs = document.querySelectorAll('.booking-tabs .booking-tab');
        const tabContents = document.querySelectorAll('.booking-content');
        
        if (!formTabs.length || !tabContents.length) {
            console.warn('Form tabs not found or content sections not found. Check HTML structure.');
            return;
        }
        
        // Initialize - ensure the first tab is active if none are
        let hasActiveTab = false;
        formTabs.forEach(tab => {
            if (tab.classList.contains('active')) {
                hasActiveTab = true;
                const tabId = tab.getAttribute('data-tab');
                const content = document.getElementById(tabId);
                if (content) content.classList.add('active');
            }
        });
        
        // If no active tab, set the first one as active
        if (!hasActiveTab && formTabs.length > 0) {
            formTabs[0].classList.add('active');
            const firstTabId = formTabs[0].getAttribute('data-tab');
            const firstContent = document.getElementById(firstTabId);
            if (firstContent) firstContent.classList.add('active');
        }
        
        // Add click handlers to tabs
        formTabs.forEach(tab => {
            tab.addEventListener('click', function(e) {
                e.preventDefault();
                const tabId = this.getAttribute('data-tab');
                
                if (!tabId) {
                    console.warn('Tab is missing data-tab attribute');
                    return;
                }
                
                const targetContent = document.getElementById(tabId);
                if (!targetContent) {
                    console.warn(`Content with ID ${tabId} not found`);
                    return;
                }
                
                // Remove active class from all tabs and contents
                formTabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                // Add active class to current tab and content
                this.classList.add('active');
                targetContent.classList.add('active');
            });
        });
    } catch (error) {
        console.error('Error in setupFormTabs:', error);
    }
}

/**
 * Initialize count-up animation for statistics
 */
function initCountUpStats() {
    const countElements = document.querySelectorAll('.count-up');
    
    if (countElements.length) {
        const options = {
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const target = parseInt(element.getAttribute('data-count'), 10);
                    const duration = 2000; // 2 seconds
                    let start = 0;
                    const startTime = performance.now();
                    
                    function updateCount(currentTime) {
                        const elapsedTime = currentTime - startTime;
                        
                        if (elapsedTime < duration) {
                            const progress = elapsedTime / duration;
                            const currentCount = Math.floor(progress * target);
                            element.textContent = currentCount;
                            requestAnimationFrame(updateCount);
                        } else {
                            element.textContent = target;
                        }
                    }
                    
                    requestAnimationFrame(updateCount);
                    observer.unobserve(element); // Only animate once
                }
            });
        }, options);
        
        countElements.forEach(element => {
            observer.observe(element);
        });
    }
}

/**
 * Adjust video background to cover the hero section
 */
function adjustVideoBackground() {
    const video = document.getElementById('heroVideo');
    
    if (video) {
        function setupVideo() {
            const heroSection = document.querySelector('.hero-section');
            const videoAspect = video.videoWidth / video.videoHeight;
            const sectionAspect = heroSection.offsetWidth / heroSection.offsetHeight;
            
            if (videoAspect > sectionAspect) {
                video.style.width = 'auto';
                video.style.height = '100%';
            } else {
                video.style.width = '100%';
                video.style.height = 'auto';
            }
        }
        
        // Set up once loaded
        video.addEventListener('loadedmetadata', setupVideo);
        
        // Adjust on resize
        window.addEventListener('resize', setupVideo);
    }
}

/**
 * Initializes the text transitions for the static hero section.
 */
function initHeroTextTransitions() {
    const badgeEl = document.getElementById('hero-badge-element');
    const headingEl = document.getElementById('hero-heading-element');
    const paragraphEl = document.getElementById('hero-paragraph-element');
    const button1El = document.getElementById('hero-button1-element');
    const button1Icon = document.getElementById('hero-button1-icon');
    const button1Text = document.getElementById('hero-button1-text');
    const button2El = document.getElementById('hero-button2-element');
    const button2Icon = document.getElementById('hero-button2-icon');
    const button2Text = document.getElementById('hero-button2-text');

    if (!headingEl || !paragraphEl || !badgeEl || !button1El || !button2El) return;

    const heroContent = [
        {
            badge: "Premium Transport at Affordable Rates",
            heading: "Experience <span class='highlight'>Royal Comfort</span> at Fair Prices",
            paragraph: "Discover Mysuru and beyond with our fleet of well-maintained vehicles and expert drivers. Unmatched comfort, safety, and luxury without the premium price tag.",
            button1: { text: "Book Your Journey", href: "https://wa.me/919482517199?text=Hello%20Utsava%20Travels%2C%20I'd%20like%20to%20book%20a%20journey.", icon: "fa-calendar-check" },
            button2: { text: "Explore Services", href: "services.html", icon: "fa-briefcase" }
        },
        {
            badge: "Luxury Travel, Budget-Friendly Prices",
            heading: "Your Journey, <span class='highlight'>Our Commitment</span> to Value",
            paragraph: "Enjoy safe, punctual, and comfortable transportation solutions with competitive rates and no hidden charges, available 24/7 for your convenience.",
            button1: { text: "Book Your Journey", href: "https://wa.me/919482517199?text=Hello%20Utsava%20Travels%2C%20I'd%20like%20to%20inquire%20about%20a%20booking.", icon: "fa-calendar-check" },
            button2: { text: "View Our Fleet", href: "fleet.html", icon: "fa-car" }
        },
        {
            badge: "Group Travel with Cost Savings",
            heading: "Travel Together, <span class='highlight'>Save Together</span>",
            paragraph: "Spacious Tempo Travellers and Minibuses with premium amenities at group-friendly rates, perfect for family trips and corporate events.",
            button1: { text: "Book For Your Group", href: "https://wa.me/919482517199?text=Hello%20Utsava%20Travels%2C%20I'd%20like%20to%20book%20for%20a%20group.", icon: "fa-users" },
            button2: { text: "See Group Vehicles", href: "fleet.html#tempo-traveller", icon: "fa-bus" }
        },
        {
            badge: "Reliable & Economical Transfers",
            heading: "Seamless Transfers, <span class='highlight'>Sensible Pricing</span>",
            paragraph: "Dependable airport pickups/drops and tailored corporate travel solutions combining professionalism with competitive rates to meet your budget.",
            button1: { text: "Book Airport Transfer", href: "https://wa.me/919482517199?text=Hello%20Utsava%20Travels%2C%20I'd%20like%20to%20book%20an%20airport%20transfer.", icon: "fa-plane-departure" },
            button2: { text: "Corporate Inquiry", href: "contact.html", icon: "fa-briefcase" }
        }
    ];

    let currentIndex = 0;
    const intervalTime = 6000; // Match previous slide interval
    const fadeDuration = 500; // Duration of the fade animation (ms)

    function updateHeroContent() {
        // Fade out current content
        badgeEl.classList.add('text-fade-out');
        headingEl.classList.add('text-fade-out');
        paragraphEl.classList.add('text-fade-out');
        button1El.classList.add('text-fade-out');
        button2El.classList.add('text-fade-out');

        setTimeout(() => {
            // Update content after fade out
            currentIndex = (currentIndex + 1) % heroContent.length;
            const content = heroContent[currentIndex];

            badgeEl.textContent = content.badge;
            headingEl.innerHTML = content.heading;
            paragraphEl.textContent = content.paragraph;

            button1Text.textContent = content.button1.text;
            button1El.href = content.button1.href;
            button1Icon.className = `fas ${content.button1.icon}`;

            button2Text.textContent = content.button2.text;
            button2El.href = content.button2.href;
            button2Icon.className = `fas ${content.button2.icon}`;

            // Fade in new content - Delay this slightly
            setTimeout(() => {
                badgeEl.classList.remove('text-fade-out');
                headingEl.classList.remove('text-fade-out');
                paragraphEl.classList.remove('text-fade-out');
                button1El.classList.remove('text-fade-out');
                button2El.classList.remove('text-fade-out');
                
                // Add fade-in class to start the fade-in animation
                badgeEl.classList.add('text-fade-in');
                headingEl.classList.add('text-fade-in');
                paragraphEl.classList.add('text-fade-in');
                button1El.classList.add('text-fade-in');
                button2El.classList.add('text-fade-in');
            }, 10); // Short delay to ensure CSS updates

        }, fadeDuration); // Wait for fade-out to visually complete
    }

    // Set the interval for transitions
    setInterval(updateHeroContent, intervalTime);
    
    // Initial classes for first load (ensures correct styling before first transition)
    badgeEl.classList.add('text-fade-in');
    headingEl.classList.add('text-fade-in');
    paragraphEl.classList.add('text-fade-in');
    button1El.classList.add('text-fade-in');
    button2El.classList.add('text-fade-in');
}

// Add smooth scrolling to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Don't scroll for dropdown toggles in mobile view
        if (this.parentElement.classList.contains('dropdown') && window.innerWidth < 992) {
            return;
        }
        
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            e.preventDefault();
            
            // Close mobile menu if open
            const mainNav = document.querySelector('.main-nav');
            const mobileToggle = document.querySelector('.mobile-nav-toggle');
            
            if (mainNav && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.classList.remove('nav-open');
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});