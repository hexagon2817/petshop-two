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
    const colors = ['#4a90e2', '#f8b400', '#7ed321', '#ff6b8b', '#9b59b6'];
    
    for (let i = 0; i < 20; i++) {
        const element = document.createElement('div');
        element.classList.add('floating-element');
        
        const size = Math.random() * 120 + 30;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const duration = Math.random() * 40 + 20;
        const delay = Math.random() * 15;
        
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        element.style.left = `${posX}%`;
        element.style.top = `${posY}%`;
        element.style.backgroundColor = color;
        element.style.opacity = Math.random() * 0.15 + 0.05;
        element.style.animationDelay = `${delay}s`;
        element.style.animationDuration = `${duration}s`;
        
        bg.appendChild(element);
    }
}

// Contact card interactions
function showContactInfo(type) {
    const cards = document.querySelectorAll('.contact-card');
    cards.forEach(card => {
        const info = card.querySelector('.contact-info');
        info.style.display = 'none';
        card.style.transform = 'translateY(0) scale(1)';
    });
    
    const activeCard = event.currentTarget;
    const info = activeCard.querySelector('.contact-info');
    info.style.display = 'block';
    activeCard.style.transform = 'translateY(-20px) scale(1.05)';
    
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(74, 144, 226, 0.2);
        transform: translate(-50%, -50%);
        pointer-events: none;
    `;
    
    activeCard.appendChild(ripple);
    
    ripple.animate([
        { width: '0', height: '0', opacity: 1 },
        { width: '400px', height: '400px', opacity: 0 }
    ], {
        duration: 800,
        easing: 'ease-out'
    });
    
    setTimeout(() => ripple.remove(), 800);
    
    // Show notification
    const notifications = {
        'call': 'Call us now at (555) 123-PETS',
        'email': 'Email us at help@pawsandwhiskers.com',
        'visit': 'Visit us at 123 Pet Street'
    };
    
    showNotification(notifications[type]);
}

// 3D Form interactions
const form3d = document.querySelector('.form-3d');

form3d.addEventListener('mousemove', (e) => {
    const rect = form3d.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateY = ((x - centerX) / centerX) * 5;
    const rotateX = ((centerY - y) / centerY) * 5;
    
    form3d.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

form3d.addEventListener('mouseleave', () => {
    form3d.style.transform = 'rotateX(0) rotateY(0)';
});

// Form submission with animation
function submitForm(event) {
    event.preventDefault();
    
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('.submit-btn-3d');
    
    // Change button to loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Create success animation
        const successMsg = document.createElement('div');
        successMsg.innerHTML = `
            <div style="background: rgba(126, 211, 33, 0.1); color: #7ed321; padding: 20px; border-radius: 10px; margin-top: 20px; border-left: 4px solid #7ed321; animation: slideIn 0.5s ease;">
                <i class="fas fa-check-circle me-2"></i>
                <strong>Message Sent!</strong> We'll get back to you within 24 hours.
            </div>
        `;
        
        form.appendChild(successMsg);
        
        // Reset form
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Create confetti effect
        createConfetti();
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMsg.remove();
        }, 5000);
    }, 2000);
    
    return false;
}

// Interactive map
function showMap() {
    const overlay = document.querySelector('.map-overlay');
    const mapContainer = document.getElementById('mapContainer');
    
    // Animate overlay out
    overlay.style.opacity = '0';
    overlay.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        overlay.style.display = 'none';
        
        // Show interactive map (simulated)
        const mapDiv = document.getElementById('map');
        mapDiv.style.display = 'block';
        mapDiv.innerHTML = `
            <div style="width: 100%; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; flex-direction: column;">
                <i class="fas fa-map-marked-alt" style="font-size: 4rem; margin-bottom: 20px;"></i>
                <h3>Interactive Map</h3>
                <p>📍 123 Pet Street, Animal City</p>
                <button class="btn btn-light mt-3" onclick="getDirections()">
                    <i class="fas fa-directions me-2"></i> Get Directions
                </button>
            </div>
        `;
        
        // Add map markers animation
        setTimeout(() => {
            addMapMarkers();
        }, 500);
    }, 500);
}

function addMapMarkers() {
    const mapDiv = document.getElementById('map');
    
    for (let i = 0; i < 5; i++) {
        const marker = document.createElement('div');
        marker.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            background: ${i === 0 ? '#f8b400' : '#4a90e2'};
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 0 10px rgba(0,0,0,0.3);
            animation: ${i === 0 ? 'pulse 1.5s infinite' : 'none'};
            top: ${40 + Math.random() * 60}%;
            left: ${30 + Math.random() * 60}%;
        `;
        
        mapDiv.appendChild(marker);
    }
}

// Live chat interactions
function startChat() {
    showNotification('💬 Live chat started! How can we help you today?');
    
    // Scroll to chat section
    document.querySelector('.live-chat-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function chatOption(option) {
    const chatWidget = document.querySelector('.chat-widget');
    const responses = {
        'grooming': 'We offer full grooming services including baths, haircuts, nail trimming, and teeth cleaning. Would you like to book an appointment?',
        'appointment': 'Great! Let me check available slots. What day and time works best for you?',
        'emergency': 'For emergencies, please call (555) 123-HELP immediately. Our emergency team is available 24/7.'
    };
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-bubble';
    userMsg.style.background = '#e3f2fd';
    userMsg.style.marginLeft = 'auto';
    userMsg.style.marginRight = '0';
    userMsg.innerHTML = `<p class="mb-0">${getUserMessage(option)}</p>`;
    userMsg.style.animation = 'slideIn 0.5s ease';
    
    chatWidget.insertBefore(userMsg, chatWidget.querySelector('.chat-options'));
    
    // Add bot response after delay
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-bubble';
        botMsg.innerHTML = `<p class="mb-0">${responses[option]}</p>`;
        botMsg.style.animation = 'slideIn 0.5s ease';
        
        chatWidget.insertBefore(botMsg, chatWidget.querySelector('.chat-options'));
        
        // Scroll to new messages
        userMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1000);
}

function getUserMessage(option) {
    const messages = {
        'grooming': 'I\'m interested in grooming services',
        'appointment': 'I want to book an appointment',
        'emergency': 'I need emergency assistance'
    };
    return messages[option];
}

// FAQ accordion
function toggleFAQ(item) {
    const isActive = item.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        item.classList.add('active');
        
        // Add animation
        item.style.animation = 'none';
        setTimeout(() => {
            item.style.animation = 'slideIn 0.3s ease';
        }, 10);
    }
}

// CTA interactions
function bookAppointment() {
    showNotification('📅 Redirecting to appointment booking...');
    
    // Create booking modal
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 9999;">
            <div style="background: white; padding: 40px; border-radius: 20px; max-width: 500px; width: 90%;">
                <h3 class="mb-4">Book Appointment</h3>
                <p class="mb-4">Please call +91 82322066487 or visit our booking portal.</p>
                <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">
                    Close
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function callNow() {
    window.location.href = 'tel:8232066487';
}

function getDirections() {
    showNotification('📍 Opening directions in maps...');
}

// Helper functions
function showNotification(message) {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div style="position: fixed; top: 100px; right: 20px; background: white; padding: 15px 25px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); z-index: 9999; animation: slideInRight 0.5s ease;">
            <i class="fas fa-info-circle me-2" style="color: #4a90e2;"></i>
            ${message}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

function createConfetti() {
    const cta = document.getElementById('contactCta');
    const colors = ['#4a90e2', '#f8b400', '#7ed321', '#ff6b8b', '#9b59b6'];
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('cta-particle');
        
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        cta.appendChild(particle);
        
        // Animate particle
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 200 + 100;
        const duration = Math.random() * 2000 + 1000;
        
        particle.animate([
            { 
                transform: 'translate(0, 0) scale(1)',
                opacity: 1 
            },
            { 
                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                opacity: 0 
            }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.2, 0, 0.8, 1)'
        });
        
        setTimeout(() => particle.remove(), duration);
    }
}

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    initFloatingBg();
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
});












/* ===== Contact CTA particle trail (drop-in) ===== */
(function () {
  const container = document.getElementById('contactCta');
  if (!container) return;

  // Configuration (tweakable)
  const BASE_MAX_CONCURRENT = 60;   // max DOM particles alive at once
  const MAX_PARTICLES_PER_MOVE = 6; // upper per-mousemove burst
  const MIN_SIZE = 6;
  const MAX_SIZE = 18;
  const MIN_DIST_TO_EMIT = 4;      // px - only emit if pointer moved this far
  const DEFAULT_DURATION = 900;    // ms

  // adapt to device: lower limits for mobile / low-memory
  const isMobile = window.matchMedia('(pointer: coarse)').matches;
  const deviceMemory = navigator.deviceMemory || 4; // fallback
  const MAX_CONCURRENT = Math.max(16, Math.floor(BASE_MAX_CONCURRENT * (isMobile ? 0.6 : 1) * Math.min(1, deviceMemory / 4)));

  // Respect reduced motion
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return; // disable effects entirely if user asked reduced motion

  // Pool to reuse elements and avoid creation churn
  const pool = [];
  let inUse = 0;

  for (let i = 0; i < MAX_CONCURRENT; i++) {
    const el = document.createElement('div');
    el.className = 'cta-particle';
    el.style.position = 'absolute';
    el.style.left = '0px';
    el.style.top = '0px';
    el.style.width = `${MIN_SIZE}px`;
    el.style.height = `${MIN_SIZE}px`;
    el.addEventListener('animationend', () => {
      // recycle element: stop animation and hide
      el.classList.remove('animate');
      el.style.opacity = '0';
      el.style.background = '';
      el.style.transform = '';
      el.style.removeProperty('--dx');
      el.style.removeProperty('--dy');
      el.style.removeProperty('--dur');
      el._inUse = false;
      inUse = Math.max(0, inUse - 1);
    });
    pool.push(el);
  }

  function getParticleFromPool() {
    for (let i = 0; i < pool.length; i++) {
      const p = pool[i];
      if (!p._inUse) {
        p._inUse = true;
        inUse++;
        return p;
      }
    }
    return null; // all busy
  }

  // Rate-limiting based on distance + per-move cap
  let lastX = null, lastY = null;
  let lastTime = performance.now();

  function emitAt(clientX, clientY, palette = 'light') {
    if (inUse >= MAX_CONCURRENT) return; // cap
    const p = getParticleFromPool();
    if (!p) return;

    // configure
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const size = Math.floor(Math.random() * (MAX_SIZE - MIN_SIZE) + MIN_SIZE);
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${x - size / 2}px`;
    p.style.top = `${y - size / 2}px`;

    // color palette options
    const palettes = {
      light: ['#ffffff', '#f8b400', '#7ed321', '#4a90e2', '#ff6b8b'],
      warm: ['#ff9a76','#ff6b8b','#ffd166'],
      cool: ['#6ec6ff','#4a90e2','#9b59b6']
    };
    const colors = palettes[palette] || palettes.light;
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.borderRadius = '50%';
    p.style.opacity = '1';

    // random direction and distance, with slight upward bias
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 60 + 40;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - (10 + Math.random() * 20);

    // set CSS vars used by animation
    p.style.setProperty('--dx', `${dx}px`);
    p.style.setProperty('--dy', `${dy}px`);
    const duration = Math.floor(DEFAULT_DURATION * (0.85 + Math.random() * 0.5));
    p.style.setProperty('--dur', `${duration}ms`);

    // append if not already
    if (!p.isConnected) container.appendChild(p);

    // trigger animation
    // force reflow to restart animation reliably
    void p.offsetWidth;
    p.classList.add('animate');
  }

  function handlePointerMove(e) {
    // pick coordinates (touch support)
    const clientX = (e.clientX !== undefined) ? e.clientX : (e.touches && e.touches[0] && e.touches[0].clientX);
    const clientY = (e.clientY !== undefined) ? e.clientY : (e.touches && e.touches[0] && e.touches[0].clientY);
    if (clientX == null || clientY == null) return;

    const now = performance.now();
    const dt = now - lastTime;
    lastTime = now;

    if (lastX == null || lastY == null) {
      lastX = clientX; lastY = clientY;
    }

    const dx = clientX - lastX;
    const dy = clientY - lastY;
    const dist = Math.hypot(dx, dy);

    // only emit when pointer moved a bit; prevents flooding when mouse idle
    if (dist < MIN_DIST_TO_EMIT && dt < 80) return;

    lastX = clientX; lastY = clientY;

    // scale emission by pointer speed but keep upper limit
    const speed = dist / Math.max(1, dt); // px per ms
    const scaled = Math.min(MAX_PARTICLES_PER_MOVE, Math.ceil(speed * (isMobile ? 80 : 120)));
    const emitCount = Math.max(1, scaled);

    // choose palette from target (if button has data-palette)
    let palette = 'light';
    try {
      const targetBtn = e.target && e.target.closest && e.target.closest('button[data-palette], a[data-palette]');
      if (targetBtn && targetBtn.dataset && targetBtn.dataset.palette) palette = targetBtn.dataset.palette;
    } catch (err) {}

    for (let i = 0; i < emitCount; i++) {
      // small jitter so not all particles overlap
      const jitterX = (Math.random() - 0.5) * 10;
      const jitterY = (Math.random() - 0.5) * 10;
      emitAt(clientX + jitterX, clientY + jitterY, palette);
      if (inUse >= MAX_CONCURRENT) break;
    }
  }

  // Burst on enter (lightweight)
  function burstOnEnter(e) {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const palette = btn.dataset.palette || 'light';
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const x = rect.left + Math.random() * rect.width;
        const y = rect.top + Math.random() * rect.height;
        emitAt(x, y, palette);
      }, i * 30);
    }
  }

  // Attach listeners (passive where appropriate)
  container.addEventListener('pointermove', handlePointerMove, { passive: true });
  container.addEventListener('touchmove', handlePointerMove, { passive: true });

  const buttons = container.querySelectorAll('button[data-palette], a[data-palette]');
  buttons.forEach(btn => {
    btn.addEventListener('mouseenter', burstOnEnter);
    btn.addEventListener('click', () => burstOnEnter({ currentTarget: btn }));
  });

  // cleanup on page hide to avoid leftover nodes/animations
  window.addEventListener('pagehide', () => {
    pool.forEach(p => {
      if (p && p.parentNode) p.parentNode.removeChild(p);
    });
  }, { passive: true });
})();
