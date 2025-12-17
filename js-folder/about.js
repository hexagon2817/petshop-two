  const toggler = document.querySelector('.no-border-toggle');
  const openIcon = toggler.querySelector('.toggler-open');
  const closeIcon = toggler.querySelector('.toggler-close');

  toggler.addEventListener('click', () => {
    const isOpen = toggler.getAttribute('aria-expanded') === "true";

    if (isOpen) {
      openIcon.classList.add("d-none");
      closeIcon.classList.remove("d-none");
    } else {
      openIcon.classList.remove("d-none");
      closeIcon.classList.add("d-none");
    }
  });












// Handle active nav link change
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function (e) {

    // Ignore dropdown toggle—it should not get "active"
    if (this.classList.contains('dropdown-toggle')) return;

    // Remove active from all nav links
    document.querySelectorAll('.nav-link').forEach(item => {
      item.classList.remove('active');
    });

    // Add active to the clicked one
    this.classList.add('active');

    // Prevent navigation for demo
    // e.preventDefault();

    // Update first content section title (demo effect)
    const page = this.getAttribute('data-page');
    const title = document.querySelector('.content-section h2');

    if (page && title) {
      const pageNames = {
        home: "Home",
        food: "Pet Food",
        toys: "Toys & Accessories",
        grooming: "Grooming Services",
        services: "Our Services",
        contact: "Contact Us"
      };
      title.textContent = `You clicked: ${pageNames[page] || page}`;
    }
  });
});

// Navbar scroll animation (shrink on scroll)
window.addEventListener('scroll', 
(() => {
  const navbar = document.querySelector('.pet-navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 50; // px

  const onScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled-glass');
    } else {
      navbar.classList.remove('scrolled-glass');
    }
  };

  // Init state + listen
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}));






















// Initialize floating background elements
function initFloatingBg() {
    const bg = document.getElementById('floatingBg');
    if (!bg) return;
    const colors = ['#4a90e2', '#f8b400', '#7ed321', '#ff6b8b', '#9b59b6'];
    
    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.classList.add('floating-element');
        
        const size = Math.random() * 100 + 50;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const duration = Math.random() * 30 + 20;
        const delay = Math.random() * 10;
        
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        element.style.left = `${posX}%`;
        element.style.top = `${posY}%`;
        element.style.backgroundColor = color;
        element.style.opacity = Math.random() * 0.2 + 0.05;
        element.style.animationDelay = `${delay}s`;
        element.style.animationDuration = `${duration}s`;
        
        bg.appendChild(element);
    }
}

// Parallax effect for hero
function initParallax() {
    const bg = document.querySelector('.parallax-bg');
    if (!bg) return;
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        bg.style.transform = `translate3d(0, ${rate}px, 0)`;
    });
}

// Interactive timeline
function initTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (!timelineItems.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.3 });
    timelineItems.forEach(item => observer.observe(item));
}

// Animated statistics counters
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count')) || 0;
        let count = 0;
        const increment = target / 100;
        
        const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
                count = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(count);
        }, 20);
    }
}

// Interactive particle effects for CTA
function initParticleEffects() {
    const cta = document.getElementById('interactiveCta');
    if (!cta) return;
    
    cta.addEventListener('mousemove', function(e) {
        if (Math.random() > 0.7) { // Limit particle creation
            createParticle(e.clientX, e.clientY);
        }
    });
    
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.classList.add('cta-particle');
        
        // Position relative to viewport — append to CTA container
        const container = document.querySelector('.interactive-cta');
        if (!container) return;
        const rect = container.getBoundingClientRect();
        particle.style.left = `${x - rect.left}px`;
        particle.style.top = `${y - rect.top}px`;
        
        container.appendChild(particle);
        
        // Random size and color
        const size = Math.random() * 10 + 5;
        const colors = ['#ffffff', '#f8b400', '#7ed321', '#4a90e2'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        
        // Animate particle
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 100 + 50;
        const duration = Math.random() * 1000 + 500;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 0.8 },
            { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.2, 0, 0.8, 1)'
        });
        
        setTimeout(() => { particle.remove(); }, duration);
    }
    
    // Exposed helper used by CTA hover
    window.createParticles = function(element) {
        const rect = element.getBoundingClientRect();
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                createParticle(
                    rect.left + Math.random() * rect.width,
                    rect.top + Math.random() * rect.height
                );
            }, i * 50);
        }
    };
}

// Team member hover effects
function initTeamInteractions() {
    window.showMemberInfo = function(element) {
        const overlay = element.querySelector('.member-overlay');
        if (overlay) overlay.style.transform = 'translateY(0)';
        
        // Create sparkle effect
        const rect = element.getBoundingClientRect();
        for (let i = 0; i < 5; i++) {
            const sparkle = document.createElement('div');
            sparkle.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: white;
                border-radius: 50%;
                pointer-events: none;
                z-index: 10;
            `;
            sparkle.style.left = `${Math.random() * rect.width}px`;
            sparkle.style.top = `${Math.random() * rect.height}px`;
            element.appendChild(sparkle);
            sparkle.animate([
                { transform: 'scale(1)', opacity: 1 },
                { transform: 'scale(0)', opacity: 0 }
            ], { duration: 800, easing: 'ease-out' });
            setTimeout(() => sparkle.remove(), 800);
        }
    };
}

// Value card animations
function initValueCards() {
    window.animateCard = function(element) {
        const card = element.querySelector('.value-card');
        if (!card) return;
        card.style.transform = 'translateY(-20px) scale(1.05)';
        
        // Ripple
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255,255,255,0.3);
            transform: translate(-50%, -50%);
            pointer-events: none;
        `;
        card.appendChild(ripple);
        ripple.animate([
            { width: '0', height: '0', opacity: 1 },
            { width: '300px', height: '300px', opacity: 0 }
        ], { duration: 600, easing: 'ease-out' });
        setTimeout(() => { card.style.transform = ''; ripple.remove(); }, 600);
    };
}

// Story exploration
function initStoryInteractions() {
    window.exploreStory = function() {
        const storyCard = document.querySelector('.story-card');
        if (storyCard) storyCard.style.transform = 'translateY(-20px) rotateX(10deg)';
        
        const text = document.createElement('div');
        text.textContent = '🎬 Story Starting...';
        text.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 20px 40px;
            border-radius: 10px;
            z-index: 10000;
            font-weight: bold;
            pointer-events: none;
        `;
        document.body.appendChild(text);
        text.animate([
            { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
            { opacity: 0, transform: 'translate(-50%, -50%) scale(0.5)' }
        ], { duration: 2000, easing: 'ease-out' });
        setTimeout(() => {
            if (storyCard) storyCard.style.transform = '';
            text.remove();
            alert('Welcome to our story! We began in 2010 with a dream to create a safe haven for pets.');
        }, 1000);
    };
    
    window.readMoreStory = function() {
        const storyContent = document.querySelector('.story-card p:nth-of-type(2)');
        if (!storyContent) return;
        if (storyContent.textContent.length > 200) {
            storyContent.textContent = storyContent.textContent.substring(0, 200) + '...';
            return;
        }
        storyContent.style.maxHeight = storyContent.scrollHeight + 'px';
        storyContent.style.transition = 'max-height 0.5s ease';
        storyContent.textContent = "In 2010, veterinarian Dr. Sarah Johnson opened a small pet clinic with a big dream: to create a place where pets receive the same love and care as family members. With just three dedicated staff members and a passion for animal welfare, we began our journey. Today, that dream has grown into Paws & Whiskers – a comprehensive pet care center serving thousands of furry friends. Our journey is built on compassion, expertise, and an unwavering commitment to animal welfare. We believe every pet deserves the best possible care, and we're dedicated to making that a reality for every family that walks through our doors.";
    };
}

// Initialize content scripts
document.addEventListener('DOMContentLoaded', function() {
    initFloatingBg();
    initParallax();
    initTimeline();
    initStats();
    initParticleEffects();
    initTeamInteractions();
    initValueCards();
    initStoryInteractions();

    // small reveal animations using animate.css classes if loaded
    const animatedElements = document.querySelectorAll('.story-card, .value-card, .team-member-3d, .stat-box');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    animatedElements.forEach(el => observer.observe(el));
});
