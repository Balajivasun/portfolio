// ==========================================================================
// 1. TYPEWRITER EFFECT
// ==========================================================================
const typewriterText = document.getElementById('typewriter');
const phrases = [
  "B.Tech in AI & Data Science",
  "Autonomous Agent Developer",
  "Java & Python Programmer",
  "Swarm Intelligence Enthusiast"
];
let phraseIndex = 0;
let characterIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    typewriterText.textContent = currentPhrase.substring(0, characterIndex - 1);
    characterIndex--;
    typeSpeed = 50; // faster deletion
  } else {
    typewriterText.textContent = currentPhrase.substring(0, characterIndex + 1);
    characterIndex++;
    typeSpeed = 100; // standard writing speed
  }

  // Handle speed variation & switching phrase
  if (!isDeleting && characterIndex === currentPhrase.length) {
    // Finished typing phrase, pause before delete
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && characterIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typeSpeed = 500; // brief pause before next phrase
  }

  setTimeout(type, typeSpeed);
}

// Start Typewriter
document.addEventListener('DOMContentLoaded', () => {
  if (typewriterText) {
    setTimeout(type, 1000);
  }
});


// ==========================================================================
// 2. MOBILE MENU & NAVBAR SCROLL EFFECT
// ==========================================================================
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');

if (mobileMenu && navLinks) {
  mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change menu icon
    const icon = mobileMenu.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  });

  // Close menu on click of nav link
  const links = navLinks.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const icon = mobileMenu.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  });
}

// Scroll active header links & navbar styling
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active section indicator
  const sections = document.querySelectorAll('section');
  const scrollPosition = window.scrollY + 150; // offset for nav height

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPosition >= top && scrollPosition < top + height) {
      const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (activeLink) {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        activeLink.classList.add('active');
      }
    }
  });
});


// Spark trail cursor removed by user request


// ==========================================================================
// 3. DOCTOR STRANGE PORTAL CANVAS & HIGH-FIDELITY GRAPHICS
// ==========================================================================
const portalCanvas = document.getElementById('portal-canvas');
const portalCtx = portalCanvas ? portalCanvas.getContext('2d') : null;

if (portalCanvas && portalCtx) {
  portalCanvas.width = 500;
  portalCanvas.height = 500;

  const centerX = portalCanvas.width / 2;
  const centerY = portalCanvas.height / 2;
  
  let ringAngle1 = 0;
  let ringAngle2 = 0;
  let pulseTimer = 0;
  
  const portalSparks = [];
  const maxPortalSparks = 75; // Rich particle density
  
  // High-fidelity portal streak sparks (automatic spiral velocity)
  class PortalSpark {
    constructor(radius) {
      this.radius = radius;
      this.reset();
    }
    
    reset() {
      this.angle = Math.random() * Math.PI * 2;
      this.radialOffset = Math.random() * 16 - 8;
      this.size = Math.random() * 2.2 + 0.6;
      
      // Spiral velocities: rotates and travels outward
      this.angularVelocity = Math.random() * 0.016 + 0.008;
      this.radialVelocity = Math.random() * 0.6 + 0.3;
      this.life = 1.0;
      this.decay = Math.random() * 0.012 + 0.006;
      
      this.hue = Math.random() * 25 + 18; // Amber-gold hue range
    }
    
    update() {
      this.angle += this.angularVelocity;
      this.radius += this.radialVelocity;
      this.life -= this.decay;
      
      if (this.life <= 0) {
        this.reset();
      }
    }
    
    draw(ctx) {
      const currentRadius = this.radius + this.radialOffset;
      const x = centerX + Math.cos(this.angle) * currentRadius;
      const y = centerY + Math.sin(this.angle) * currentRadius;
      
      const prevAngle = this.angle - this.angularVelocity * 1.5;
      const prevRadius = this.radius - this.radialVelocity * 1.5 + this.radialOffset;
      const prevX = centerX + Math.cos(prevAngle) * prevRadius;
      const prevY = centerY + Math.sin(prevAngle) * prevRadius;
      
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(prevX, prevY);
      
      ctx.strokeStyle = `rgba(255, ${Math.floor(100 + this.life * 155)}, ${Math.floor(this.life * 45)}, ${this.life})`;
      ctx.lineWidth = this.size * this.life;
      ctx.lineCap = 'round';
      ctx.shadowBlur = this.size * 3;
      ctx.shadowColor = `rgba(255, 120, 0, ${this.life})`;
      ctx.stroke();
      ctx.restore();
    }
  }
  
  const portalRadius = 142;
  for (let i = 0; i < maxPortalSparks; i++) {
    portalSparks.push(new PortalSpark(portalRadius));
  }
  
  // Intricate magical runic ring subdivisions
  function drawRunicRing(ctx, radius, angle, segments, color, thickness = 1.5) {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.beginPath();
    for (let i = 0; i < segments; i++) {
      const rot = (i * Math.PI * 2) / segments;
      const innerX = Math.cos(rot) * (radius - 8);
      const innerY = Math.sin(rot) * (radius - 8);
      const outerX = Math.cos(rot) * radius;
      const outerY = Math.sin(rot) * radius;
      ctx.moveTo(innerX, innerY);
      ctx.lineTo(outerX, outerY);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Draw complex sacred geometric layout behind avatar
  function drawMagicSeal(ctx, radius, angle, color) {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.shadowBlur = 12;
    ctx.shadowColor = color;
    
    // Hexagon
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const rot = (i * Math.PI) / 3;
      const x = Math.cos(rot) * (radius - 12);
      const y = Math.sin(rot) * (radius - 12);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    
    // Hexagram triangles
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const rot = (i * Math.PI * 2) / 3;
      const x = Math.cos(rot) * (radius - 15);
      const y = Math.sin(rot) * (radius - 15);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const rot = (i * Math.PI * 2) / 3 + Math.PI;
      const x = Math.cos(rot) * (radius - 15);
      const y = Math.sin(rot) * (radius - 15);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    // Connecting rays
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const rot = (i * Math.PI) / 6;
      ctx.moveTo(Math.cos(rot) * (radius - 20), Math.sin(rot) * (radius - 20));
      ctx.lineTo(Math.cos(rot) * radius, Math.sin(rot) * radius);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawGlowRing(ctx, radius, color, thickness) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.shadowBlur = 24;
    ctx.shadowColor = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.stroke();
    ctx.restore();
  }
  
  function animatePortal() {
    portalCtx.clearRect(0, 0, portalCanvas.width, portalCanvas.height);
    
    pulseTimer += 0.035;
    const pulseIntensity = Math.sin(pulseTimer) * 0.08 + 0.18;
    
    const radialGlow = portalCtx.createRadialGradient(centerX, centerY, 50, centerX, centerY, portalRadius + 20);
    radialGlow.addColorStop(0, 'rgba(255, 100, 0, 0.15)');
    radialGlow.addColorStop(0.5, 'rgba(255, 160, 0, 0.05)');
    radialGlow.addColorStop(1, 'transparent');
    
    portalCtx.save();
    portalCtx.fillStyle = radialGlow;
    portalCtx.beginPath();
    portalCtx.arc(centerX, centerY, portalRadius + 30, 0, Math.PI * 2);
    portalCtx.fill();
    portalCtx.restore();
    
    drawGlowRing(portalCtx, portalRadius, `rgba(255, 110, 0, ${pulseIntensity})`, 4);
    drawGlowRing(portalCtx, portalRadius - 10, 'rgba(255, 180, 0, 0.08)', 1);
    
    ringAngle1 += 0.0035;
    ringAngle2 -= 0.0055;
    
    drawRunicRing(portalCtx, portalRadius, ringAngle1, 16, 'rgba(255, 125, 0, 0.7)', 1.5);
    drawMagicSeal(portalCtx, portalRadius - 12, ringAngle2, 'rgba(255, 185, 0, 0.45)');
    drawRunicRing(portalCtx, portalRadius - 22, ringAngle1 * 1.4, 24, 'rgba(255, 90, 0, 0.3)', 1);
    
    portalSparks.forEach(spark => {
      spark.update();
      spark.draw(portalCtx);
    });
    
    requestAnimationFrame(animatePortal);
  }
  
  animatePortal();
}


// ==========================================================================
// 4. ORBITING TECH LOGOS ALONG THE GOLDEN PORTAL RING (CLOCKWISE)
// ==========================================================================
const orbitContainer = document.getElementById('orbit-logos');
const orbitItems = orbitContainer ? orbitContainer.querySelectorAll('.orbit-item') : [];

if (orbitContainer && orbitItems.length > 0) {
  let orbitAngle = 0;
  
  const rx = 180; // Moved further out to prevent overlapping the golden ring
  const ry = 180; // Moved further out to prevent overlapping the golden ring
  const rz = 0;   // Flat 2D circle
  
  const totalItems = orbitItems.length;
  
  function updateOrbits() {
    orbitAngle += 0.012; // Clockwise rotation speed
    
    orbitItems.forEach((item, index) => {
      // Calculate offset angle for equal spacing
      const offset = (index * (Math.PI * 2)) / totalItems;
      const currentAngle = orbitAngle + offset;
      
      // Calculate circular coordinates
      const x = Math.cos(currentAngle) * rx;
      const y = Math.sin(currentAngle) * ry;
      
      const scale = 0.95; // Balanced size on the portal ring
      const opacity = 1.0; // Fully visible on the ring
      const zIndex = 15; // Always in front of the canvas rings
      
      const centerX = orbitContainer.clientWidth / 2;
      const centerY = orbitContainer.clientHeight / 2;
      
      item.style.left = `${centerX + x - item.clientWidth / 2}px`;
      item.style.top = `${centerY + y - item.clientHeight / 2}px`;
      item.style.transform = `translate3d(0, 0, ${rz}px) scale(${scale})`;
      item.style.opacity = opacity;
      item.style.zIndex = zIndex;
    });
    
    requestAnimationFrame(updateOrbits);
  }
  
  updateOrbits();
}



// ==========================================================================
// 5. PORTFOLIO FILTER & TRANSITIONS
// ==========================================================================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioGrid = document.getElementById('portfolio-grid');
const portfolioItems = portfolioGrid ? portfolioGrid.querySelectorAll('.portfolio-item') : [];

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active from all
    filterButtons.forEach(b => b.classList.remove('active'));
    // Add active to current
    btn.classList.add('active');
    
    const filterValue = btn.getAttribute('data-filter');
    
    portfolioItems.forEach(item => {
      const category = item.getAttribute('data-category');
      
      if (filterValue === 'all' || category === filterValue) {
        item.style.display = 'flex';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 300);
      }
    });
  });
});


// ==========================================================================
// 6. PROJECT DETAILS MODAL INJECTION
// ==========================================================================
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body-content');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCloseBackdrop = document.getElementById('modal-close-backdrop');

// Project Data Repository (Balajivasun M's Github Repositories)
const projectData = {
  "1": {
    title: "AutoRoute Intelligence",
    category: "AI & Optimization",
    bg: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
    icon: "fa-route",
    desc: "AutoRoute Intelligence is an AI-powered spatial network and path planning optimizer. It processes grid nodes and topological maps to resolve spatial coordinates and dynamic route configurations, facilitating logistics calculations.",
    features: [
      "Integrates predictive route models factoring transit latencies",
      "Dynamic node cost calculations based on path availability variables",
      "Vectorized pipeline scaling efficiently for heavy network graphs",
      "Interactive data imports/exports for mapping API compatibility"
    ],
    tech: ["Python", "Machine Learning", "NetworkX", "Pandas", "Scikit-Learn"],
    demoLink: "https://github.com/Balajivasun/AutoRoute-Intelligence",
    codeLink: "https://github.com/Balajivasun/AutoRoute-Intelligence"
  },
  "2": {
    title: "AI Learning Agent",
    category: "Autonomous Agents",
    bg: "linear-gradient(135deg, #581c87, #8b5cf6)",
    icon: "fa-robot",
    desc: "An autonomous agent ecosystem mapping user knowledge milestones. Utilizing checkpoint verification mechanics and Feynman explanations, the engine self-assesses learning speeds and programs adaptive recall queues.",
    features: [
      "Feynman text correlation checking explanations against reference files",
      "Automated checkpoint verification evaluating step-by-step progress",
      "Spaced review intervals charting knowledge decay and trigger states",
      "Streamlit UI panel rendering real-time queries and retention charts"
    ],
    tech: ["Python", "LLM APIs", "Streamlit", "Sentence Transformers", "SQLite"],
    demoLink: "https://github.com/Balajivasun/AI-learning-agent-",
    codeLink: "https://github.com/Balajivasun/AI-learning-agent-"
  },
  "3": {
    title: "AI Anti-Corruption Engine",
    category: "Audit & Verification",
    bg: "linear-gradient(135deg, #15803d, #22c55e)",
    icon: "fa-shield-halved",
    desc: "An intelligent security audit system designed to process public transaction datasets. Applies machine learning anomaly detection models to highlight corruption indicators, audit leaks, and transaction anomalies.",
    features: [
      "Unsupervised anomaly detection utilizing Isolation Forest frameworks",
      "Automated document parsers cleaning ingress PDF and CSV spreadsheets",
      "Localized fraud and risk profiling flagging transaction outliers",
      "Dynamic audit visualizations compiling outlier graphs and reports"
    ],
    tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Flask"],
    demoLink: "https://github.com/Balajivasun/ai-anti-corruption-engine",
    codeLink: "https://github.com/Balajivasun/ai-anti-corruption-engine"
  },
  "4": {
    title: "endee",
    category: "Web & Tools",
    bg: "linear-gradient(135deg, #b91c1c, #ef4444)",
    icon: "fa-feather",
    desc: "A modular, lightweight full-stack framework and middleware script designed to optimize system query pipelines, request parameters routing, and database session handling.",
    features: [
      "High throughput request routers matching dynamic route patterns",
      "Automated database connectors streamlining secure table updates",
      "Token verification middlewares preventing access leakage",
      "Complete status console tracing running pipelines and logs"
    ],
    tech: ["HTML5/CSS3", "JavaScript", "Node.js", "Express", "SQLite"],
    demoLink: "https://github.com/Balajivasun/endee",
    codeLink: "https://github.com/Balajivasun/endee"
  },
  "5": {
    title: "ET-Alpha Swarm",
    category: "Swarm Intelligence",
    bg: "linear-gradient(135deg, #0f172a, #475569)",
    icon: "fa-circle-nodes",
    desc: "ET-Alpha Swarm simulates decentralized agent cooperation. It models foraging behaviors, genetic algorithm paths optimization, and flocking dynamics under variable environment boundaries.",
    features: [
      "Real-time visual simulations rendering localized agent coordinates",
      "Swarm heuristics charting ant colony and pheromone drift dynamics",
      "Genetic algorithm generations adjusting neural vectors over iterations",
      "Custom console panel to modify population densities and simulation parameters"
    ],
    tech: ["Python", "Swarm Heuristics", "Genetic Algorithms", "Pygame", "NumPy"],
    demoLink: "https://github.com/Balajivasun/ET-Alpha-Swarm",
    codeLink: "https://github.com/Balajivasun/ET-Alpha-Swarm"
  }
};

// Wire project cards
const detailButtons = document.querySelectorAll('.portfolio-item');
detailButtons.forEach(card => {
  card.addEventListener('click', (e) => {
    const id = card.getAttribute('data-id');
    const data = projectData[id];
    if (data) {
      openModal(data);
    }
  });
});

function openModal(data) {
  const techBadges = data.tech.map(t => `<span class="tech-badge">${t}</span>`).join('');
  const featuresList = data.features.map(f => `<li>${f}</li>`).join('');
  
  modalBody.innerHTML = `
    <h2>${data.title}</h2>
    <span class="modal-tag">${data.category}</span>
    
    <div class="modal-img-placeholder" style="background: ${data.bg}">
      <i class="fa-solid ${data.icon}"></i>
    </div>
    
    <div class="modal-section-title">Project Vision</div>
    <p class="modal-desc">${data.desc}</p>
    
    <div class="modal-section-title">Key Elements</div>
    <ul class="modal-features">
      ${featuresList}
    </ul>
    
    <div class="modal-section-title">Tech Stack</div>
    <div class="modal-tech-stack">
      ${techBadges}
    </div>
    
    <div class="modal-links">
      <a href="${data.demoLink}" class="btn btn-primary" target="_blank"><span>Launch Project</span> <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
      <a href="${data.codeLink}" class="btn btn-secondary" target="_blank"><span>View Source</span> <i class="fa-brands fa-github"></i></a>
    </div>
  `;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock background scroll
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = ''; // Unlock background scroll
}

if (modalCloseBtn && modalCloseBackdrop) {
  modalCloseBtn.addEventListener('click', closeModal);
  modalCloseBackdrop.addEventListener('click', closeModal);
}

// Close modal on Escape key
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});


// ==========================================================================
// 7. SCROLL INTERSECTION OBSERVER FOR STATS COUNTERS
// ==========================================================================
const statsCard = document.querySelector('.about-stats-card');
const statNumbers = document.querySelectorAll('.stat-number');
let countersTriggered = false;

if (statsCard && statNumbers.length > 0) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersTriggered) {
        countersTriggered = true;
        
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'));
          const duration = 2000; // 2 seconds
          const stepTime = 30; // ms between updates
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;
          
          const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
              stat.textContent = target;
              clearInterval(counter);
            } else {
              stat.textContent = Math.floor(current);
            }
          }, stepTime);
        });
        
        statsObserver.unobserve(statsCard);
      }
    });
  }, { threshold: 0.5 });
  
  statsObserver.observe(statsCard);
}
