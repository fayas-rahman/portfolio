/* ========================================= */
/* Fayas Rahman PORTFOLIO — VOID-CORE SCRIPTS         */
/* ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ============================
    // 1. MOUSE RIPPLE / PARTICLE EFFECT
    // ============================
    function spawnParticle(x, y) {
        const particle = document.createElement('div');
        particle.classList.add('mouse-particle');

        // Random neon color from brand palette
        const colors = ['#00f5c4', '#7b2fff', '#ff4d1c'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        const size = Math.random() * 6 + 3; // 3–9px
        const angle = Math.random() * 360;
        const distance = Math.random() * 40 + 20;
        const duration = Math.random() * 400 + 400;

        particle.style.cssText = `
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            box-shadow: 0 0 ${size * 2}px ${color};
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance}px;
            animation-duration: ${duration}ms;
        `;

        document.body.appendChild(particle);
        particle.addEventListener('animationend', () => particle.remove());
    }

    let lastSpawn = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSpawn > 40) { // throttle: max ~25 particles/sec
            lastSpawn = now;
            spawnParticle(e.clientX, e.clientY);
        }
    });



    // ============================
    // 2. PARALLAX ORBS
    // ============================
    const orbs = document.querySelectorAll('.parallax-orb');

    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        orbs.forEach((orb, i) => {
            const speed = (i + 1) * 25;
            orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });


    // ============================
    // 3. SCROLL REVEAL (IntersectionObserver)
    // ============================
    const revealEls = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Don't unobserve — one-time reveal
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealEls.forEach(el => revealObserver.observe(el));


    // ============================
    // 4. ANIMATED STAT COUNTERS
    // ============================
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000; // ms
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            el.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        requestAnimationFrame(update);
    }

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => statObserver.observe(el));


    // ============================
    // 5. SMOOTH ANCHOR SCROLLING
    // ============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });


    // ============================
    // 6. CONTACT FORM HANDLER
    // ============================
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple visual feedback
            const btn = form.querySelector('.btn-primary');
            const originalText = btn.querySelector('span').textContent;
            btn.querySelector('span').textContent = 'Launching...';
            btn.style.opacity = '0.7';
            btn.style.pointerEvents = 'none';

            setTimeout(() => {
                btn.querySelector('span').textContent = 'Protocol Initiated ✓';
                btn.style.opacity = '1';
                setTimeout(() => {
                    btn.querySelector('span').textContent = originalText;
                    btn.style.pointerEvents = 'auto';
                    form.reset();
                }, 2000);
            }, 1500);
        });
    }


    // ============================
    // 7. NAVBAR SCROLL EFFECT
    // ============================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
            navbar.style.padding = '1rem 5%';
            navbar.style.background = 'rgba(6, 6, 10, 0.85)';
        } else {
            navbar.style.padding = '1.5rem 5%';
            navbar.style.background = 'rgba(6, 6, 10, 0.5)';
        }
        lastScroll = currentScroll;
    });


    // ============================
    // 8. 3D PORTRAIT SCROLL & TILT
    // ============================
    const portraitScene = document.querySelector('.portrait-scene');
    const portraitContainer = document.querySelector('.portrait-container');

    if (portraitScene && portraitContainer) {
        // Scroll-based 360 Rotation
        window.addEventListener('scroll', () => {
            const scrollPercent = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
            const rotationY = scrollPercent * 360; // 360 degree rotation over full page
            const rotationX = Math.sin(scrollPercent * Math.PI) * 20; // Slight X-tilt on mid-scroll

            portraitScene.style.transform = `rotateY(${rotationY}deg) rotateX(${rotationX}deg)`;
        });

        // Mouse- Tilt Effect (Extra Polish)
        portraitContainer.addEventListener('mousemove', (e) => {
            const rect = portraitContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;

            portraitContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        portraitContainer.addEventListener('mouseleave', () => {
            portraitContainer.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    }

});
