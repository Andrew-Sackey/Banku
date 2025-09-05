// Combined JavaScript for Banku Group Website
// Optimized to prevent conflicts and improve performance

(function() {
    'use strict';
    
    // Global variables
    let isInitialized = false;
    let navbar, navLinks, heroStats, primaryBtn, scrollIndicator;
    
    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        if (isInitialized) return; // Prevent double initialization
        isInitialized = true;
        
        // Cache DOM elements
        cacheElements();
        
        // Initialize modules
        initNavbar();
        initHeroTypewriter(); // NEW: Updated hero with typewriter
        initPerformanceOptimizations();
    });
    
    // Cache frequently used DOM elements
    function cacheElements() {
        navbar = document.getElementById('navbar');
        navLinks = document.querySelectorAll('.nav-link');
        heroStats = document.querySelector('.hero-stats');
        primaryBtn = document.querySelector('.btn-primary');
        scrollIndicator = document.querySelector('.scroll-indicator');
    }
    
    // ========== NAVBAR MODULE ==========
    function initNavbar() {
        if (!navbar) return;
        
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const logo = document.querySelector('.nav-logo');
        const ctaButton = document.querySelector('.cta-button');
        const navLinksContainer = document.querySelector('.nav-links');
        
        // Navbar scroll effect with throttling
        let ticking = false;
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    handleNavbarScroll();
                    updateActiveLink();
                    handleScrollIndicator();
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        // Smooth scrolling for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                handleNavLinkClick.call(this, e);
                // Close mobile menu after clicking a link
                if (navLinksContainer && navLinksContainer.classList.contains('mobile-open')) {
                    closeMobileMenu(mobileToggle, navLinksContainer);
                }
            });
        });
        
        // Logo hover effects
        if (logo) {
            logo.addEventListener('mouseenter', () => {
                logo.style.transform = 'translateY(-2px) scale(1.05)';
            });
            logo.addEventListener('mouseleave', () => {
                logo.style.transform = 'translateY(0) scale(1)';
            });
        }
        
        // CTA button ripple effect
        if (ctaButton) {
            ctaButton.addEventListener('click', createRippleEffect);
        }
        
        // Mobile menu toggle functionality
        if (mobileToggle && navLinksContainer) {
            mobileToggle.addEventListener('click', function() {
                toggleMobileMenu(this, navLinksContainer);
            });
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!navbar.contains(e.target) && navLinksContainer.classList.contains('mobile-open')) {
                    closeMobileMenu(mobileToggle, navLinksContainer);
                }
            });
            
            // Close mobile menu on window resize
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768 && navLinksContainer.classList.contains('mobile-open')) {
                    closeMobileMenu(mobileToggle, navLinksContainer);
                }
            });
        }
    }
    
    function handleNavbarScroll() {
        if (!navbar) return;
        
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    function handleNavLinkClick(e) {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Get target section and scroll
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection && navbar) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
    
    function updateActiveLink() {
        if (!navbar || !navLinks.length) return;
        
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - navbar.offsetHeight - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // ========== MOBILE MENU FUNCTIONS ==========
    function toggleMobileMenu(toggle, navContainer) {
        const isOpen = navContainer.classList.contains('mobile-open');
        
        if (isOpen) {
            closeMobileMenu(toggle, navContainer);
        } else {
            openMobileMenu(toggle, navContainer);
        }
    }
    
    function openMobileMenu(toggle, navContainer) {
        toggle.classList.add('active');
        navContainer.classList.add('mobile-open');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
        
        // Add blur effect to background content
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            heroSection.style.filter = 'blur(3px)';
        }
    }
    
    function closeMobileMenu(toggle, navContainer) {
        toggle.classList.remove('active');
        navContainer.classList.remove('mobile-open');
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Remove blur effect
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            heroSection.style.filter = '';
        }
    }
    
    // REPLACE YOUR initHeroTypewriter FUNCTION WITH THIS DEBUG VERSION
function initHeroTypewriter() {
    console.log('🚀 initHeroTypewriter called');
    
    // Find elements with debugging
    const typewriterText = document.querySelector('.typewriter-text');
    const subtitle = document.querySelector('.typewriter-subtitle');
    const line1 = document.querySelector('.typewriter-line:first-child');
    const line2 = document.querySelector('.main-text');
    const cursor = document.querySelector('.cursor');
    
    // Debug: Log what we found
    console.log('🔍 Element search results:', {
        typewriterText: typewriterText ? 'FOUND' : 'NOT FOUND',
        subtitle: subtitle ? 'FOUND' : 'NOT FOUND', 
        line1: line1 ? 'FOUND' : 'NOT FOUND',
        line2: line2 ? 'FOUND' : 'NOT FOUND',
        cursor: cursor ? 'FOUND' : 'NOT FOUND'
    });
    
    // Log the actual HTML content to see what's there
    if (typewriterText) {
        console.log('📝 typewriterText HTML:', typewriterText.innerHTML);
    }
    
    // Button click effects
    if (primaryBtn) {
        primaryBtn.addEventListener('click', function(e) {
            createRippleEffect.call(this, e);
            
            // Scroll to companies section
            const companiesSection = document.querySelector('#companies') || document.querySelector('#portfolio');
            if (companiesSection) {
                companiesSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Badge shimmer effect
    const heroBadge = document.querySelector('.hero-badge');
    if (heroBadge) {
        heroBadge.addEventListener('mouseenter', function() {
            const badgeGlow = this.querySelector('.badge-glow');
            if (badgeGlow) {
                badgeGlow.style.animation = 'shimmer 0.8s ease-out';
            }
        });
    }
    
    // Scroll indicator click
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // MODIFIED: Start typewriter with better condition checking
    if (line1 && line2) {
        console.log('✅ Required elements found, starting typewriter!');
        startTypewriterSequence();
    } else {
        console.error('❌ Missing required elements:', {
            line1: !!line1,
            line2: !!line2
        });
        
        // Let's try to find them a different way
        console.log('🔄 Trying alternative selectors...');
        const allTypewriterLines = document.querySelectorAll('.typewriter-line');
        console.log('Found typewriter lines:', allTypewriterLines.length);
        allTypewriterLines.forEach((line, index) => {
            console.log(`Line ${index}:`, line.textContent, line.classList.toString());
        });
    }
    
    // Animation timeline
    function startTypewriterSequence() {
        console.log('🎬 Starting typewriter sequence');
        
        // Reset all elements
        resetElements();
        
        // Start the sequence
        setTimeout(() => {
            console.log('⌨️ Typing "The"...');
            // Type "The"
            line1.style.width = '0';
            line1.style.borderRight = '2px solid #3b82f6';
            line1.style.opacity = '1';
            line1.style.overflow = 'hidden';
            line1.style.whiteSpace = 'nowrap';
            
            animateTypewriter(line1, 'The', 150, () => {
                console.log('✅ Finished typing "The"');
                // Remove cursor from first line
                line1.style.borderRight = 'none';
                
                setTimeout(() => {
                    console.log('⌨️ Typing "Banku Group"...');
                    // Type "Banku Group"
                    line2.style.width = '0';
                    line2.style.borderRight = '2px solid #ec4899';
                    line2.style.opacity = '1';
                    line2.style.overflow = 'hidden';
                    line2.style.whiteSpace = 'nowrap';
                    
                    animateTypewriter(line2, 'Banku Group', 120, () => {
                        console.log('✅ Finished typing "Banku Group"');
                        // Show cursor after typing
                        setTimeout(() => {
                            line2.style.borderRight = 'none';
                            if (cursor) {
                                cursor.style.opacity = '1';
                                console.log('👁️ Cursor shown');
                            }
                            
                            // Show subtitle
                            setTimeout(() => {
                                if (subtitle) {
                                    subtitle.style.opacity = '1';
                                    subtitle.style.transform = 'translateY(0)';
                                    console.log('📄 Subtitle shown');
                                }
                                
                                // Hold for a moment, then fade out and restart
                                setTimeout(() => {
                                    console.log('🔄 Restarting sequence...');
                                    fadeOutAndRestart();
                                }, 3000);
                            }, 1000);
                        }, 500);
                    });
                }, 800);
            });
        }, 1000);
    }
    
    function animateTypewriter(element, text, speed, callback) {
        let i = 0;
        element.textContent = '';
        
        function typeChar() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeChar, speed);
            } else {
                if (callback) callback();
            }
        }
        
        typeChar();
    }
    
    function fadeOutAndRestart() {
        const container = document.querySelector('.typewriter-container');
        if (!container) return;
        
        // Fade out with scale effect
        container.style.transition = 'all 1s ease-out';
        container.style.opacity = '0';
        container.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            // Reset and fade back in
            container.style.transition = 'all 0.8s ease-out';
            container.style.opacity = '1';
            container.style.transform = 'scale(1)';
            
            // Restart the sequence
            setTimeout(() => {
                startTypewriterSequence();
            }, 500);
        }, 1200);
    }
    
    function resetElements() {
        console.log('🔄 Resetting elements');
        // Reset first line
        if (line1) {
            line1.style.opacity = '0';
            line1.style.width = 'auto';
            line1.style.borderRight = 'none';
            line1.style.overflow = 'visible';
            line1.style.whiteSpace = 'normal';
            line1.textContent = 'The';
        }
        
        // Reset second line
        if (line2) {
            line2.style.opacity = '0';
            line2.style.width = 'auto';
            line2.style.borderRight = 'none';
            line2.style.overflow = 'visible';
            line2.style.whiteSpace = 'normal';
            line2.textContent = 'Banku Group';
        }
        
        // Reset cursor
        if (cursor) {
            cursor.style.opacity = '0';
        }
        
        // Reset subtitle
        if (subtitle) {
            subtitle.style.opacity = '0';
            subtitle.style.transform = 'translateY(20px)';
            subtitle.style.transition = 'all 0.6s ease-out';
        }
    }
    
    // Add interactive hover effects to the typewriter container
    const container = document.querySelector('.typewriter-container');
    if (container) {
        container.addEventListener('mouseenter', function() {
            // Subtle scale effect on hover
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease-out';
        });
        
        container.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
}
    // ========== UTILITY FUNCTIONS ==========
    function createRippleEffect(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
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
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            z-index: 1;
        `;
        
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 600);
    }
    
    function addDynamicStyles() {
        if (document.getElementById('banku-dynamic-styles')) return; // Prevent duplicate styles
        
        const style = document.createElement('style');
        style.id = 'banku-dynamic-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            .btn-primary {
                position: relative;
                overflow: hidden;
            }
            
            .scroll-indicator {
                cursor: pointer;
                transition: opacity 0.3s ease;
            }
            
            .hero-badge {
                cursor: pointer;
            }
            
            .nav-logo {
                transition: transform 0.3s ease;
            }
        `;
        document.head.appendChild(style);
    }
    
    // ========== PERFORMANCE OPTIMIZATIONS ==========
    function initPerformanceOptimizations() {
        // Add dynamic styles
        addDynamicStyles();
        
        // Detect low-end devices and reduce animations
        const isLowEndDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
        
        if (isLowEndDevice) {
            const expensiveAnimations = document.querySelectorAll('.floating-shapes, .connection-lines');
            expensiveAnimations.forEach(element => {
                element.style.display = 'none';
            });
        }
        
        // Reduce motion for users who prefer it
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--animation-duration', '0.01s');
            const animatedElements = document.querySelectorAll('[class*="animate"], [class*="transition"]');
            animatedElements.forEach(el => {
                el.style.animation = 'none';
                el.style.transition = 'none';
            });
        }
    }
    
    // ========== ERROR HANDLING ==========
    window.addEventListener('error', function(e) {
        console.warn('Banku Group Website Error:', e.error);
        // Graceful degradation - ensure basic functionality still works
    });
    
})();

// About Section JavaScript - Premium Experience
(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', function() {
        initAboutSection();
    });
    
    function initAboutSection() {
        initScrollAnimations();
        initCardInteractions();
        animateStatCounters();
        initParallaxEffects();
    }
    
    // Enhanced scroll-triggered animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Trigger stat counters when impact section comes into view
                    if (entry.target.classList.contains('impact-section')) {
                        setTimeout(() => animateStatCounters(), 300);
                    }
                    
                    // Add staggered animation for value cards
                    if (entry.target.classList.contains('values-grid')) {
                        animateValueCards();
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements
        const elementsToAnimate = [
            '.about-header',
            '.founder-section',
            '.core-values',
            '.impact-section',
            '.values-grid'
        ];
        
        elementsToAnimate.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => observer.observe(el));
        });
    }
    
    // Animate value cards with stagger
    function animateValueCards() {
        const valueCards = document.querySelectorAll('.value-card');
        valueCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'translateX(0)';
                card.style.opacity = '1';
            }, index * 200);
        });
    }
    
    // Enhanced card interactions
    function initCardInteractions() {
        // Founder card interaction
        const founderCard = document.querySelector('.founder-card');
        if (founderCard) {
            founderCard.addEventListener('mouseenter', function() {
                const image = this.querySelector('.image-placeholder');
                if (image) {
                    image.style.transform = 'scale(1.05) rotate(2deg)';
                }
            });
            
            founderCard.addEventListener('mouseleave', function() {
                const image = this.querySelector('.image-placeholder');
                if (image) {
                    image.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        }
        
        // Value cards enhanced interaction
        const valueCards = document.querySelectorAll('.value-card');
        valueCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                const icon = this.querySelector('.card-icon');
                
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                    icon.style.boxShadow = '0 15px 35px rgba(59, 130, 246, 0.4)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                const icon = this.querySelector('.card-icon');
                
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                    icon.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.3)';
                }
            });
        });
        
        // Impact stats interaction
        const statCircles = document.querySelectorAll('.stat-circle');
        statCircles.forEach(circle => {
            circle.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.1)';
                this.style.boxShadow = '0 20px 50px rgba(59, 130, 246, 0.4)';
            });
            
            circle.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '0 15px 40px rgba(59, 130, 246, 0.3)';
            });
        });
        
        // Badge shimmer effect
        const sectionBadge = document.querySelector('.section-badge');
        if (sectionBadge) {
            sectionBadge.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                const glow = this.querySelector('.badge-glow');
                if (glow) {
                    glow.style.animation = 'shimmer 0.8s ease-out';
                }
            });
            
            sectionBadge.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        }
        
        // Achievement cards interaction
        const achievements = document.querySelectorAll('.achievement');
        achievements.forEach(achievement => {
            achievement.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.background = 'rgba(255, 255, 255, 0.3)';
            });
            
            achievement.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.background = 'rgba(255, 255, 255, 0.2)';
            });
        });
    }
    
    // Enhanced stat counter animation
    function animateStatCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2500;
            const increment = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                    
                    // Add bounce effect when counter finishes
                    stat.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        stat.style.transform = 'scale(1)';
                    }, 200);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
    }
    
    // Parallax effects for background orbs (using unique selectors)
    function initParallaxEffects() {
        let ticking = false;
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    handleAboutParallax();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    function handleAboutParallax() {
        const scrolled = window.pageYOffset;
        const orbs = document.querySelectorAll('.about .orb, .about .gradient-orb');
        
        orbs.forEach((orb, index) => {
            const speed = 0.2 + (index * 0.1);
            const yPos = scrolled * speed;
            orb.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
        
        // Parallax for founder image
        const founderImage = document.querySelector('.image-placeholder');
        if (founderImage) {
            const imageSpeed = 0.05;
            const imageYPos = scrolled * imageSpeed;
            founderImage.style.transform = `translateY(${imageYPos}px)`;
        }
    }
    
    // Add enhanced CSS for interactions
    const style = document.createElement('style');
    style.textContent = `
        .image-placeholder {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-icon {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .stat-circle {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .stat-number {
            transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .section-badge {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .value-card {
            opacity: 0;
            transform: translateX(-30px);
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .animate-in .value-card {
            opacity: 1;
            transform: translateX(0);
        }
        
        .founder-card:hover .founder-badge {
            transform: translateX(-50%) scale(1.05);
        }
        
        .founder-badge {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .achievement {
            transition: all 0.3s ease;
        }
        
        .achievement:hover {
            transform: scale(1.05);
            background: rgba(255, 255, 255, 0.3);
        }
        
        .about .orb, .about .gradient-orb {
            will-change: transform;
        }
        
        .card-glow {
            transition: left 0.6s ease;
        }
        
        .value-card:hover .card-glow {
            left: 100%;
        }
    `;
    document.head.appendChild(style);
    
})();

// Companies Section JavaScript - Premium Interactions
(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', function() {
        initCompaniesSection();
    });
    
    function initCompaniesSection() {
        initScrollAnimations();
        initCardInteractions();
        initContactButtons();
        initParallaxEffects();
    }
    
    // Scroll-triggered animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Staggered animation for company cards
                    if (entry.target.classList.contains('companies-grid')) {
                        animateCompanyCards();
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements
        const elementsToAnimate = [
            '.companies-header',
            '.companies-grid'
        ];
        
        elementsToAnimate.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => observer.observe(el));
        });
    }
    
    // Animate company cards with stagger
    function animateCompanyCards() {
        const companyCards = document.querySelectorAll('.company-card');
        companyCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'translateY(0)';
                card.style.opacity = '1';
            }, index * 150);
        });
    }
    
    // Enhanced card interactions
    function initCardInteractions() {
        const companyCards = document.querySelectorAll('.company-card');
        
        companyCards.forEach(card => {
            // Card hover effects
            card.addEventListener('mouseenter', function() {
                const icon = this.querySelector('.icon-gradient');
                const services = this.querySelectorAll('.company-services li');
                
                // Icon animation
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
                
                // Services list animation
                services.forEach((service, index) => {
                    setTimeout(() => {
                        service.style.transform = 'translateX(10px)';
                        service.style.color = '#3b82f6';
                    }, index * 50);
                });
            });
            
            card.addEventListener('mouseleave', function() {
                const icon = this.querySelector('.icon-gradient');
                const services = this.querySelectorAll('.company-services li');
                
                // Reset icon
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
                
                // Reset services list
                services.forEach(service => {
                    service.style.transform = 'translateX(0)';
                    service.style.color = '#475569';
                });
            });
            
            // Card click effect for mobile
            card.addEventListener('click', function(e) {
                if (!e.target.closest('.contact-btn')) {
                    this.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                }
            });
        });
        
        // Badge shimmer effect
        const sectionBadge = document.querySelector('.section-badge');
        if (sectionBadge) {
            sectionBadge.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                const shimmer = this.querySelector('.badge-shimmer');
                if (shimmer) {
                    shimmer.style.animation = 'shimmer 0.8s ease-out';
                }
            });
            
            sectionBadge.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        }
    }
    
    // Contact button interactions
    function initContactButtons() {
        const contactButtons = document.querySelectorAll('.contact-btn');
        
        contactButtons.forEach(button => {
            // Ripple effect on click
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Create ripple effect
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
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
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                    z-index: 10;
                `;
                
                this.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => {
                    ripple.remove();
                }, 600);
                
                // Get email from the same card
                const card = this.closest('.company-card');
                const email = card.querySelector('.email').textContent;
                
                // Create mailto link
                window.open(`mailto:${email}?subject=Inquiry about your services`, '_blank');
                
                // Button feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
            
            // Enhanced hover effects
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px) scale(1.02)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        // Email click to copy functionality
        const emailElements = document.querySelectorAll('.email');
        emailElements.forEach(email => {
            email.addEventListener('click', function() {
                navigator.clipboard.writeText(this.textContent).then(() => {
                    // Show copied feedback
                    const originalText = this.textContent;
                    this.textContent = 'Copied!';
                    this.style.color = '#10b981';
                    
                    setTimeout(() => {
                        this.textContent = originalText;
                        this.style.color = '#475569';
                    }, 2000);
                });
            });
            
            email.style.cursor = 'pointer';
            email.title = 'Click to copy email';
        });
    }
    
    // Parallax effects for background orbs
    function initParallaxEffects() {
        let ticking = false;
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    handleCompaniesParallax();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    function handleCompaniesParallax() {
        const scrolled = window.pageYOffset;
        const orbs = document.querySelectorAll('.companies .bg-orb');
        
        orbs.forEach((orb, index) => {
            const speed = 0.15 + (index * 0.05);
            const yPos = scrolled * speed;
            orb.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }
    
    // Add enhanced CSS for interactions
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .contact-btn {
            position: relative;
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .icon-gradient {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .company-services li {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .section-badge {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .company-card {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .companies .bg-orb {
            will-change: transform;
        }
        
        .email {
            transition: color 0.3s ease;
        }
        
        .email:hover {
            color: #3b82f6 !important;
        }
        
        .contact-info:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: scale(1.02);
        }
        
        .contact-info {
            transition: all 0.3s ease;
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);
    
})();

// Contact Section JavaScript - Interactive Form & Animations
(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', function() {
        initContactSection();
    });
    
    function initContactSection() {
        initScrollAnimations();
        initFormValidation();
        initContactInteractions();
        initParallaxEffects();
    }
    
    // Scroll-triggered animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Staggered animation for contact methods
                    if (entry.target.classList.contains('contact-methods')) {
                        animateContactMethods();
                    }
                    
                    // Staggered animation for social links
                    if (entry.target.classList.contains('social-links')) {
                        animateSocialLinks();
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements
        const elementsToAnimate = [
            '.contact-header',
            '.contact-form-section',
            '.contact-info-section',
            '.contact-methods',
            '.social-links'
        ];
        
        elementsToAnimate.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => observer.observe(el));
        });
    }
    
    // Animate contact methods with stagger
    function animateContactMethods() {
        const methodCards = document.querySelectorAll('.method-card');
        methodCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'translateX(0)';
                card.style.opacity = '1';
            }, index * 150);
        });
    }
    
    // Animate social links with stagger
    function animateSocialLinks() {
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach((link, index) => {
            setTimeout(() => {
                link.style.transform = 'scale(1)';
                link.style.opacity = '1';
            }, index * 100);
        });
    }
    
    // Form validation and submission
    function initFormValidation() {
        const form = document.getElementById('contactForm');
        const submitBtn = document.querySelector('.submit-btn');
        
        if (!form) return;
        
        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (submitBtn) {
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    submitBtn.textContent = 'Message Sent!';
                    submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = 'linear-gradient(135deg, #3b82f6, #ec4899)';
                        form.reset();
                    }, 2000);
                }, 1500);
            }
        });
    }
    
    // Contact interactions
    function initContactInteractions() {
        // Badge shimmer effect
        const sectionBadge = document.querySelector('.section-badge');
        if (sectionBadge) {
            sectionBadge.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                const pulse = this.querySelector('.badge-pulse');
                if (pulse) {
                    pulse.style.animation = 'pulse 0.8s ease-out';
                }
            });
            
            sectionBadge.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        }
        
        // Method cards click to copy
        const methodCards = document.querySelectorAll('.method-card');
        methodCards.forEach(card => {
            card.addEventListener('click', function() {
                const content = this.querySelector('.method-content p, .info-content').textContent;
                
                navigator.clipboard.writeText(content).then(() => {
                    // Show feedback
                    const textElement = this.querySelector('.method-content p, .info-content');
                    const originalText = textElement.textContent;
                    textElement.textContent = 'Copied!';
                    textElement.style.color = '#10b981';
                    
                    setTimeout(() => {
                        textElement.textContent = originalText;
                        textElement.style.color = '#374151';
                    }, 2000);
                });
                
                // Visual feedback
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
            
            card.style.cursor = 'pointer';
            card.title = 'Click to copy';
        });
        
        // Social links
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
                
                // You can add actual social media links here
                console.log('Opening:', this.querySelector('.social-name, .social-icon').textContent || 'Social Media');
            });
        });
        
        // Info cards hover effects
        const infoCards = document.querySelectorAll('.info-card, .contact-info');
        infoCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                const icon = this.querySelector('.icon-bg, .method-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                const icon = this.querySelector('.icon-bg, .method-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
    }
    
    // Parallax effects for background shapes
    function initParallaxEffects() {
        let ticking = false;
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    handleContactParallax();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    function handleContactParallax() {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelectorAll('.contact .texture-shape');
        
        shapes.forEach((shape, index) => {
            const speed = 0.1 + (index * 0.05);
            const yPos = scrolled * speed;
            shape.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }
    
    // Add enhanced CSS for interactions
    const style = document.createElement('style');
    style.textContent = `
        .section-badge {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .method-card {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .social-link {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .icon-bg, .method-icon {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .contact .texture-shape {
            will-change: transform;
        }
        
        .method-card:hover .method-icon {
            transform: scale(1.1);
        }
        
        .social-link:hover .social-icon {
            transform: scale(1.2);
        }
        
        .submit-btn {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    
})();






// Footer JavaScript - Interactive Elements & Animations
(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', function() {
        initFooter();
    });
    
    function initFooter() {
        initScrollAnimations();
        initNewsletterForm();
        initSocialLinks();
        initContactInteractions();
        initParallaxEffects();
    }
    
    // Scroll-triggered animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Staggered animation for footer sections
                    if (entry.target.classList.contains('footer-main')) {
                        animateFooterSections();
                    }
                    
                    // Animate social icons
                    if (entry.target.classList.contains('social-icons')) {
                        animateSocialIcons();
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements
        const elementsToAnimate = [
            '.footer-main',
            '.newsletter-section',
            '.footer-bottom',
            '.social-icons'
        ];
        
        elementsToAnimate.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => observer.observe(el));
        });
    }
    
    // Animate footer sections with stagger
    function animateFooterSections() {
        const sections = document.querySelectorAll('.footer-brand, .footer-links, .footer-companies, .footer-contact');
        sections.forEach((section, index) => {
            setTimeout(() => {
                section.style.transform = 'translateY(0)';
                section.style.opacity = '1';
            }, index * 200);
        });
    }
    
    // Animate social icons with stagger
    function animateSocialIcons() {
        const socialIcons = document.querySelectorAll('.social-icon');
        socialIcons.forEach((icon, index) => {
            setTimeout(() => {
                icon.style.transform = 'translateY(0) scale(1)';
                icon.style.opacity = '1';
            }, index * 150);
        });
    }
    
    // Newsletter form functionality
    function initNewsletterForm() {
        const form = document.querySelector('.subscribe-form');
        const input = form.querySelector('input[type="email"]');
        const button = form.querySelector('.subscribe-btn');
        
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = input.value.trim();
            
            if (!email) {
                showFormMessage('Please enter your email address', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showFormMessage('Please enter a valid email address', 'error');
                return;
            }
            
            // Show loading state
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
            button.disabled = true;
            
            // Simulate subscription (replace with actual API call)
            setTimeout(() => {
                button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
                input.value = '';
                showFormMessage('Thank you for subscribing!', 'success');
                
                setTimeout(() => {
                    button.innerHTML = '<span>Subscribe</span><i class="fas fa-paper-plane"></i>';
                    button.disabled = false;
                }, 3000);
            }, 2000);
        });
        
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        function showFormMessage(message, type) {
            const existingMessage = form.querySelector('.form-message');
            if (existingMessage) {
                existingMessage.remove();
            }
            
            const messageDiv = document.createElement('div');
            messageDiv.className = `form-message ${type}`;
            messageDiv.textContent = message;
            
            form.appendChild(messageDiv);
            
            setTimeout(() => {
                messageDiv.remove();
            }, 5000);
        }
    }
    
    // Social links interactions
    function initSocialLinks() {
        const socialIcons = document.querySelectorAll('.social-icon');
        
        socialIcons.forEach(icon => {
            icon.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add click animation
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
                
                // Get social media type
                const socialType = this.classList[1]; // linkedin, twitter, etc.
                console.log(`Opening ${socialType} profile`);
                
                // You can add actual social media URLs here
                // window.open('https://linkedin.com/company/banku-group', '_blank');
            });
            
            // Enhanced hover effects
            icon.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.1)';
            });
            
            icon.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    // Contact interactions
    function initContactInteractions() {
        const contactItems = document.querySelectorAll('.contact-item');
        
        contactItems.forEach(item => {
            item.addEventListener('click', function() {
                const textContent = this.querySelector('.contact-text span').textContent;
                
                // Copy to clipboard
                navigator.clipboard.writeText(textContent).then(() => {
                    // Visual feedback
                    const originalBg = this.style.background;
                    this.style.background = 'rgba(59, 130, 246, 0.2)';
                    this.style.borderColor = '#3b82f6';
                    
                    // Show copied message
                    const copiedMsg = document.createElement('div');
                    copiedMsg.textContent = 'Copied!';
                    copiedMsg.style.cssText = `
                        position: absolute;
                        top: -30px;
                        left: 50%;
                        transform: translateX(-50%);
                        background: #10b981;
                        color: white;
                        padding: 4px 8px;
                        border-radius: 4px;
                        font-size: 0.8rem;
                        z-index: 1000;
                        animation: fadeInOut 2s ease;
                    `;
                    
                    this.style.position = 'relative';
                    this.appendChild(copiedMsg);
                    
                    setTimeout(() => {
                        this.style.background = originalBg;
                        this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                        copiedMsg.remove();
                    }, 2000);
                });
            });
            
            item.style.cursor = 'pointer';
            item.title = 'Click to copy';
        });
        
        // Footer links smooth scroll
        const footerLinks = document.querySelectorAll('.link-list a[href^="#"]');
        footerLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    // Parallax effects for background orbs
    function initParallaxEffects() {
        let ticking = false;
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    handleParallax();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    function handleParallax() {
        const scrolled = window.pageYOffset;
        const orbs = document.querySelectorAll('.footer-orb');
        
        orbs.forEach((orb, index) => {
            const speed = 0.1 + (index * 0.03);
            const yPos = scrolled * speed;
            orb.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }
    
    // Add dynamic CSS for enhanced interactions
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
            20% { opacity: 1; transform: translateX(-50%) translateY(0); }
            80% { opacity: 1; transform: translateX(-50%) translateY(0); }
            100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        }
        
        .form-message {
            margin-top: 1rem;
            padding: 0.8rem;
            border-radius: 8px;
            font-family: 'Poppins', sans-serif;
            font-size: 0.9rem;
            font-weight: 500;
            animation: slideDown 0.3s ease;
        }
        
        .form-message.success {
            background: rgba(16, 185, 129, 0.2);
            color: #10b981;
            border: 1px solid rgba(16, 185, 129, 0.3);
        }
        
        .form-message.error {
            background: rgba(239, 68, 68, 0.2);
            color: #ef4444;
            border: 1px solid rgba(239, 68, 68, 0.3);
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .social-icon {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .contact-item {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .footer-orb {
            will-change: transform;
        }
        
        .link-list a,
        .company-list a {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .bottom-links a {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
    `;
    document.head.appendChild(style);
    
})();