/* ===== EMBER PARTICLE GENERATOR ===== */
        /* Purpose: Create 35 floating ember particles in hero section */
        /* Animation: Random drift, orange/gold colors, upward float */
        function generateEmbers() {
            const container = document.getElementById('ember-container');
            const colors = ['#FF6B00', '#FFB800', '#FF8C00', '#FFA500'];
            
            for (let i = 0; i < 35; i++) {
                const ember = document.createElement('div');
                ember.className = 'ember';
                const size = Math.random() * 6 + 2; // 2-8px
                const left = Math.random() * 100;
                const duration = Math.random() * 3 + 4; // 4-7s
                const drift = (Math.random() - 0.5) * 100; // -50 to 50px drift
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                ember.style.width = size + 'px';
                ember.style.height = size + 'px';
                ember.style.left = left + '%';
                ember.style.backgroundColor = color;
                ember.style.boxShadow = `0 0 ${size * 2}px ${color}`;
                ember.style.animation = `float-up ${duration}s linear infinite`;
                ember.style.setProperty('--drift', drift + 'px');
                ember.style.animationDelay = Math.random() * 2 + 's';
                
                container.appendChild(ember);
            }
        }

        /* ===== MENU FILTER FUNCTIONALITY ===== */
        /* Purpose: Filter menu cards by category (All/Tacos/Fries/Drinks) */
        /* Triggers: Click on filter buttons */
        function setupMenuFilter() {
            const filterBtns = document.querySelectorAll('.filter-btn');
            const menuCards = document.querySelectorAll('.menu-card');
            
            filterBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const filter = this.dataset.filter;
                    
                    // Update button styles
                    filterBtns.forEach(b => {
                        b.style.background = 'rgba(255, 107, 0, 0.3)';
                        b.style.color = 'var(--cream)';
                    });
                    this.style.background = 'var(--orange)';
                    this.style.color = 'var(--black)';
                    
                    // Filter cards
                    menuCards.forEach(card => {
                        if (filter === 'all' || card.dataset.cat === filter) {
                            card.style.display = 'block';
                            setTimeout(() => card.style.opacity = '1', 10);
                        } else {
                            card.style.opacity = '0';
                            setTimeout(() => card.style.display = 'none', 300);
                        }
                    });
                });
            });
        }

        /* ===== SCROLL REVEAL WITH INTERSECTION OBSERVER ===== */
        /* Purpose: Fade in sections as they scroll into view */
        /* Implementation: IntersectionObserver on .reveal-section elements */
        function setupScrollReveal() {
            const revealSections = document.querySelectorAll('.reveal-section');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            });
            
            revealSections.forEach(section => observer.observe(section));
        }

        /* ===== SMOOTH SCROLL FOR NAV LINKS ===== */
        /* Purpose: Smooth scroll to sections on nav link click */
        function setupSmoothScroll() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    const href = this.getAttribute('href');
                    if (href !== '#' && document.querySelector(href)) {
                        e.preventDefault();
                        document.querySelector(href).scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }

        /* ===== INITIALIZE ALL FEATURES ON PAGE LOAD ===== */
        document.addEventListener('DOMContentLoaded', function() {
            generateEmbers();
            setupMenuFilter();
            setupScrollReveal();
            setupSmoothScroll();
        });

fetch('https://paymegpt.com/p/2h4FbXD').then(()=>{});