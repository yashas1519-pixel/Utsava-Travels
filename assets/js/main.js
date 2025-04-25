/**
 * Utsava Tours and Travels - Premium JavaScript
 * Author: AI Assistant
 * Version: 1.1
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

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
    
    // Double check form tabs initialization after a short delay
    setTimeout(function() {
        setupFormTabs();
    }, 500);
});

// Ensure form tabs are set up even if other resources are still loading
window.addEventListener('load', function() {
    // Final check for form tabs after everything has loaded
    setupFormTabs();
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
    // Hero slider
    const heroSlider = document.querySelector('.hero-slider');
    
    if (heroSlider && typeof Splide !== 'undefined') {
        new Splide('.hero-slider', {
            type: 'fade',
            rewind: true,
            autoplay: true,
            interval: 6000,
            speed: 1500,
            arrows: false,
            pagination: true,
            pauseOnHover: false
        }).mount();
    }
    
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
        // Toggle mobile menu
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('nav-open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mainNav.contains(e.target) && !mobileToggle.contains(e.target) && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.classList.remove('nav-open');
            }
        });
    }
    
    // Mobile dropdown toggles
    if (dropdowns.length > 0) {
        dropdowns.forEach(dropdown => {
            const dropdownLink = dropdown.querySelector('a');
            
            if (window.innerWidth < 992 && dropdownLink) {
                dropdownLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                });
            }
        });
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
 * Setup form validation
 */
function setupFormValidation() {
    const bookingForm = document.getElementById('main-booking-form');
    const packageForm = document.getElementById('package-booking-form');
    
    const validateForm = function(e) {
        // Basic validation
        let isValid = true;
        const formInputs = this.querySelectorAll('input, select');
        
        formInputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });
        
        if (!isValid) {
            e.preventDefault(); // Only prevent submission if validation fails
            alert('Please fill all required fields');
        }
        
        // If form is valid, let Formspree handle the submission
        // Add name identifier field for Formspree to identify which form was submitted
        if (isValid && !this.querySelector('input[name="_form_type"]')) {
            const formTypeInput = document.createElement('input');
            formTypeInput.type = 'hidden';
            formTypeInput.name = '_form_type';
            formTypeInput.value = this.id === 'main-booking-form' ? 'vehicle_booking' : 'package_booking';
            this.appendChild(formTypeInput);
        }
    };
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', validateForm);
    }
    
    if (packageForm) {
        packageForm.addEventListener('submit', validateForm);
    }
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