// ========================================
// MOBILE NAVIGATION TOGGLE
// ========================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ========================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// ANIMATED COUNTER FOR STATISTICS
// ========================================
const animateCounter = (element, target, duration = 2000) => {
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = target % 1 !== 0 
                ? current.toFixed(1) 
                : Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target % 1 !== 0 
                ? target.toFixed(1) 
                : target;
        }
    };
    
    updateCounter();
};

// ========================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Animate statistics counters when they come into view
            if (entry.target.classList.contains('stats-banner')) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const target = parseFloat(stat.getAttribute('data-target'));
                    animateCounterWithEasing(stat, target);
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in-up').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// Observe stats banner
const statsBanner = document.querySelector('.stats-banner');
if (statsBanner) {
    observer.observe(statsBanner);
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================
const revealElements = () => {
    const reveals = document.querySelectorAll('.about-card, .goals-card, .audience-card, .strategy-card');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize reveal elements with initial styles
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.about-card, .goals-card, .audience-card, .strategy-card');
    revealElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    });
});

window.addEventListener('scroll', revealElements);

// ========================================
// PARALLAX EFFECT FOR HERO SECTION
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / 600);
    }
});

// ========================================
// DYNAMIC HERO BACKGROUND ANIMATION
// ========================================
const createFloatingShapes = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const shapes = ['circle', 'square', 'triangle'];
    const colors = ['rgba(236, 72, 153, 0.3)', 'rgba(124, 58, 237, 0.3)', 'rgba(91, 33, 182, 0.3)'];
    
    for (let i = 0; i < 15; i++) {
        const shape = document.createElement('div');
        const size = Math.random() * 100 + 50;
        const isCircle = Math.random() > 0.5;
        
        shape.className = 'floating-shape';
        shape.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: ${isCircle ? '50%' : '10px'};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: 0.3;
            animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
            z-index: 0;
            filter: blur(${Math.random() * 3}px);
        `;
        hero.appendChild(shape);
    }
    
    // Add some animated particles
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 5 + 2}px;
            height: ${Math.random() * 5 + 2}px;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: twinkle ${Math.random() * 3 + 2}s infinite ease-in-out;
            z-index: 0;
        `;
        hero.appendChild(particle);
    }
};

// Add floating animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0) rotate(0deg);
        }
        25% {
            transform: translate(20px, -20px) rotate(90deg);
        }
        50% {
            transform: translate(0, -40px) rotate(180deg);
        }
        75% {
            transform: translate(-20px, -20px) rotate(270deg);
        }
    }
    
    @keyframes twinkle {
        0%, 100% {
            opacity: 0.2;
            transform: scale(1);
        }
        50% {
            opacity: 1;
            transform: scale(1.5);
        }
    }
    
    @keyframes float-diagonal {
        0% {
            transform: translate(0, 0);
        }
        100% {
            transform: translate(100vw, -100vh);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// BUTTON HOVER EFFECTS WITH RIPPLE
// ========================================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ========================================
// SCROLL PROGRESS INDICATOR
// ========================================
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #5B21B6, #EC4899);
        width: 0%;
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

// ========================================
// INITIALIZE ALL FEATURES
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    createFloatingShapes();
    createScrollProgress();
    revealElements();
    createCursorTrail();
    createStaggeredAnimation();
    addCardTiltEffect();
    // animateTextReveal(); // Uncomment for text reveal effect
    addParallaxEffect();
    addScrollColorChange();
    animateIconsOnHover();
    createBackgroundAnimation();
    animateSectionGradients();
    
    // Add smooth entrance animation to page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Add interactive hover effects to all links
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// ========================================
// ACTIVE SECTION HIGHLIGHTING IN NAVBAR
// ========================================
const sections = document.querySelectorAll('section[id]');

const highlightNav = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
        
        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.style.color = '#5B21B6';
        } else if (navLink) {
            navLink.style.color = '#1F2937';
        }
    });
};

window.addEventListener('scroll', highlightNav);

// ========================================
// TYPING EFFECT FOR HERO TITLE (Optional Enhancement)
// ========================================
const typeWriter = (element, text, speed = 100) => {
    let i = 0;
    element.textContent = '';
    
    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    
    type();
};

// Uncomment to enable typing effect on hero title
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 50);
// }

// ========================================
// ACCESSIBILITY: KEYBOARD NAVIGATION
// ========================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ========================================
// LAZY LOADING FOR IMAGES (Future Enhancement)
// ========================================
const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
};

// Call when needed
// lazyLoadImages();

// ========================================
// CURSOR TRAIL ANIMATION
// ========================================
const createCursorTrail = () => {
    const trail = [];
    const trailLength = 20;
    
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail';
        dot.style.cssText = `
            position: fixed;
            width: ${10 - i * 0.3}px;
            height: ${10 - i * 0.3}px;
            background: linear-gradient(135deg, #EC4899, #7C3AED);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: ${1 - i * 0.05};
            transition: transform 0.1s ease;
        `;
        document.body.appendChild(dot);
        trail.push(dot);
    }
    
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    const animateTrail = () => {
        let x = mouseX;
        let y = mouseY;
        
        trail.forEach((dot, index) => {
            const nextDot = trail[index - 1] || { offsetLeft: x, offsetTop: y };
            
            dot.style.left = x + 'px';
            dot.style.top = y + 'px';
            
            x += (nextDot.offsetLeft - x) * 0.3;
            y += (nextDot.offsetTop - y) * 0.3;
        });
        
        requestAnimationFrame(animateTrail);
    };
    
    animateTrail();
};

// ========================================
// SECTION REVEAL WITH STAGGER ANIMATION
// ========================================
const createStaggeredAnimation = () => {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const elements = section.querySelectorAll('.fade-in-up, .about-card, .goals-card, .audience-card, .strategy-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    elements.forEach((el, index) => {
                        setTimeout(() => {
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0) scale(1)';
                        }, index * 100);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(section);
    });
};

// ========================================
// CARD TILT EFFECT ON MOUSE MOVE
// ========================================
const addCardTiltEffect = () => {
    const cards = document.querySelectorAll('.about-card, .goals-card, .audience-card, .strategy-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
};

// ========================================
// TEXT REVEAL ANIMATION
// ========================================
const animateTextReveal = () => {
    const textElements = document.querySelectorAll('h2, h3');
    
    textElements.forEach(el => {
        const text = el.textContent;
        el.textContent = '';
        el.style.opacity = '1';
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    let index = 0;
                    const interval = setInterval(() => {
                        if (index < text.length) {
                            el.textContent += text[index];
                            index++;
                        } else {
                            clearInterval(interval);
                        }
                    }, 30);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(el);
    });
};

// ========================================
// PARALLAX SCROLL EFFECT FOR SECTIONS (DISABLED FOR ICONS)
// ========================================
const addParallaxEffect = () => {
    // Parallax effect disabled for icons to prevent unwanted scrolling behavior
    // Icons will use CSS animations instead
};

// ========================================
// CONFETTI EFFECT FOR CTA BUTTONS
// ========================================
const createConfetti = (x, y) => {
    const colors = ['#EC4899', '#7C3AED', '#5B21B6', '#F59E0B', '#10B981'];
    const confettiCount = 30;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${x}px;
            top: ${y}px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            pointer-events: none;
            z-index: 9999;
            animation: confetti-fall ${Math.random() * 2 + 1}s ease-out forwards;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
};

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confetti-fall {
        to {
            transform: translateY(100vh) rotate(${Math.random() * 360}deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Add confetti to CTA buttons
document.querySelectorAll('.cta-buttons .btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        createConfetti(e.clientX, e.clientY);
    });
});

// ========================================
// SCROLL-TRIGGERED NUMBER COUNTER WITH EASING
// ========================================
const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

const animateCounterWithEasing = (element, target, duration = 2000) => {
    const startTime = performance.now();
    
    const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuart(progress);
        const current = easedProgress * target;
        
        element.textContent = target % 1 !== 0 
            ? current.toFixed(1) 
            : Math.floor(current);
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target % 1 !== 0 
                ? target.toFixed(1) 
                : target;
        }
    };
    
    requestAnimationFrame(updateCounter);
};

// ========================================
// SECTION BACKGROUND COLOR CHANGE ON SCROLL
// ========================================
const addScrollColorChange = () => {
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
                section.style.transition = 'background-color 0.5s ease';
            }
        });
    });
};

// ========================================
// ICON ANIMATION ON HOVER
// ========================================
const animateIconsOnHover = () => {
    const icons = document.querySelectorAll('.card-icon, .goals-icon, .strategy-icon, .audience-card i');
    
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.animation = 'shake 0.5s ease';
        });
        
        icon.addEventListener('animationend', () => {
            icon.style.animation = '';
        });
    });
};

// ========================================
// DYNAMIC BACKGROUND PATTERNS
// ========================================
const createBackgroundAnimation = () => {
    const sections = document.querySelectorAll('.about-section, .goals-section, .audience-section, .strategies-section');
    
    sections.forEach((section, index) => {
        // Create floating decorative elements
        for (let i = 0; i < 5; i++) {
            const decorator = document.createElement('div');
            const symbols = ['◆', '●', '■', '▲', '★'];
            const colors = ['rgba(124, 58, 237, 0.08)', 'rgba(236, 72, 153, 0.08)', 'rgba(91, 33, 182, 0.08)'];
            
            decorator.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            decorator.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 40 + 20}px;
                color: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                pointer-events: none;
                z-index: 0;
                animation: float-left-right ${Math.random() * 10 + 10}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
                opacity: 0.4;
            `;
            
            section.style.position = 'relative';
            section.appendChild(decorator);
        }
    });
};

// Add animated gradient to section backgrounds
const animateSectionGradients = () => {
    const sections = document.querySelectorAll('.about-section, .audience-section');
    
    let hue = 0;
    setInterval(() => {
        hue = (hue + 1) % 360;
        sections.forEach((section, index) => {
            const offset = index * 60;
            section.style.filter = `hue-rotate(${(hue + offset) % 10}deg)`;
        });
    }, 100);
};

// Copy website link to clipboard
const shareButton = document.getElementById('shareBtn');
if (shareButton) {
    shareButton.addEventListener('click', function() {
        const currentUrl = window.location.href;
        
        // Try to use the modern clipboard API
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(currentUrl).then(() => {
                showCopiedFeedback(this);
            }).catch(err => {
                console.error('Failed to copy: ', err);
                fallbackCopyTextToClipboard(currentUrl, this);
            });
        } else {
            // Fallback for older browsers
            fallbackCopyTextToClipboard(currentUrl, this);
        }
    });
}

// Fallback copy method for older browsers
function fallbackCopyTextToClipboard(text, button) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopiedFeedback(button);
    } catch (err) {
        console.error('Fallback: Could not copy text: ', err);
    }
    
    document.body.removeChild(textArea);
}

// Show visual feedback when link is copied
function showCopiedFeedback(button) {
    const originalHTML = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check-circle"></i> Link Copied!';
    button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    
    // Trigger confetti effect if available
    if (typeof createConfetti === 'function') {
        createConfetti(button);
    }
    
    // Reset button after 3 seconds
    setTimeout(() => {
        button.innerHTML = originalHTML;
        button.style.background = '';    }, 3000);
}

// Back to Top Button Functionality
const backToTopButton = document.getElementById('backToTop');

// Show/hide button based on scroll position
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

// Smooth scroll to top when clicked
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

console.log('🌐 Digital Inclusion Advocacy Website Loaded Successfully!');
console.log('💜 #NoOneLeftBehind #DigitalJustice #GenderEqualityOnline');
