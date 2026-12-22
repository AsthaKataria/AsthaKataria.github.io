document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Resume Configuration
       ==========================================================================
       Place your resume PDF at: assets/Astha_Kataria_Resume.pdf
       Then change `available` below from `false` to `true` to enable direct
       downloads from every Download Resume button on the site.
    */
    const RESUME_CONFIG = {
        available: true,
        path: 'C:\\Users\\utkar\\OneDrive\\Desktop\\Astha Kataria Portfolio\\assets\\Kataria_Astha_Cybersecurity_Resume.pdf',
        filename: 'Kataria_Astha_Cybersecurity_Resume.pdf'
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ==========================================================================
       Initialization (with safe guards for offline / blocked CDN)
       ========================================================================== */
    if (typeof AOS !== 'undefined' && !prefersReducedMotion) {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }

    const hasGsap = typeof gsap !== 'undefined';
    if (hasGsap && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    /* ==========================================================================
       Custom Interactive Cursor (Warm Gold Accent)
       ========================================================================== */
    const cursorDot = document.getElementById('cursorDot');
    const cursorGlow = document.getElementById('cursorGlow');

    if (cursorDot && cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            if (hasGsap) {
                gsap.to(cursorGlow, {
                    x: posX,
                    y: posY,
                    duration: 0.15,
                    ease: 'power2.out'
                });
            } else {
                cursorGlow.style.left = `${posX}px`;
                cursorGlow.style.top = `${posY}px`;
            }
        });

        const clickables = document.querySelectorAll(
            'a, button, .project-card, .service-card, .social-icon-btn, .skill-tag, .preview-tab, .learning-stage'
        );

        clickables.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(0)';
                cursorGlow.style.width = '58px';
                cursorGlow.style.height = '58px';
                cursorGlow.style.background = 'rgba(204, 146, 87, 0.15)';
                cursorGlow.style.borderColor = 'rgba(204, 146, 87, 0.85)';
            });

            el.addEventListener('mouseleave', () => {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorGlow.style.width = '40px';
                cursorGlow.style.height = '40px';
                cursorGlow.style.background = 'rgba(204, 146, 87, 0.06)';
                cursorGlow.style.borderColor = 'rgba(204, 146, 87, 0.5)';
            });
        });

        document.addEventListener('mouseleave', () => {
            cursorDot.style.opacity = '0';
            cursorGlow.style.opacity = '0';
        });
        document.addEventListener('mouseenter', () => {
            cursorDot.style.opacity = '1';
            cursorGlow.style.opacity = '1';
        });
    }

    /* ==========================================================================
       Navigation & Scroll Events
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    function setMobileMenuOpen(isOpen) {
        if (!navMenu || !mobileToggle) return;
        navMenu.classList.toggle('active', isOpen);
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
        const icon = mobileToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars', !isOpen);
            icon.classList.toggle('fa-xmark', isOpen);
        }
    }

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            setMobileMenuOpen(!navMenu.classList.contains('active'));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => setMobileMenuOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                setMobileMenuOpen(false);
                mobileToggle.focus();
            }
        });
    }

    function updateScrollUI() {
        const scrollY = window.scrollY;

        if (navbar) {
            if (scrollY > 50) {
                navbar.classList.add('scrolled');
                navbar.style.padding = '0.35rem 0';
            } else {
                navbar.classList.remove('scrolled');
                navbar.style.padding = '0';
            }
        }

        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPercent = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
            scrollProgress.style.width = `${scrollPercent}%`;
        }

        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', scrollY > 500);
        }

        let currentSection = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 160;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${currentSection}`;
            link.classList.toggle('active', isMatch);
        });
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });
    }

    /* ==========================================================================
       Typing Animation (Hero Section)
       ========================================================================== */
    const typeWriterElement = document.getElementById('typewriter');
    const words = [
        'Cybersecurity',
        'Phishing Analysis',
        'Email Security',
        'Python Development',
        'Threat Detection',
        'Data Analytics'
    ];

    if (typeWriterElement && !prefersReducedMotion) {
        let wordIndex = 0;
        let charIndex = words[0].length;
        let isDeleting = true;

        function typeEffect() {
            const currentWord = words[wordIndex];
            let typeSpeed = isDeleting ? 55 : 110;

            if (isDeleting) {
                charIndex--;
                typeWriterElement.textContent = currentWord.substring(0, charIndex);
            } else {
                charIndex++;
                typeWriterElement.textContent = currentWord.substring(0, charIndex);
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 1900;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400;
            }

            setTimeout(typeEffect, typeSpeed);
        }

        // Start cleanly after reading initial "Cybersecurity" word
        setTimeout(typeEffect, 1800);
    }

    /* ==========================================================================
       Featured Project Interactive Module Preview Tabs
       ========================================================================== */
    const previewTabs = Array.from(document.querySelectorAll('[data-preview-tab]'));
    const previewPanels = Array.from(document.querySelectorAll('.preview-panel'));

    function activatePreviewTab(tab) {
        const targetId = tab.getAttribute('data-preview-tab');

        previewTabs.forEach((t) => {
            const isSelected = t === tab;
            t.classList.toggle('active', isSelected);
            t.setAttribute('aria-selected', String(isSelected));
            t.setAttribute('tabindex', isSelected ? '0' : '-1');
        });

        previewPanels.forEach((panel) => {
            const isTarget = panel.id === targetId;
            panel.classList.toggle('active', isTarget);
            panel.hidden = !isTarget;
        });
    }

    previewTabs.forEach((tab, index) => {
        tab.setAttribute('tabindex', tab.classList.contains('active') ? '0' : '-1');
        tab.addEventListener('click', () => activatePreviewTab(tab));

        tab.addEventListener('keydown', (e) => {
            let nextIndex = -1;
            if (e.key === 'ArrowRight') nextIndex = (index + 1) % previewTabs.length;
            if (e.key === 'ArrowLeft') nextIndex = (index - 1 + previewTabs.length) % previewTabs.length;
            if (e.key === 'Home') nextIndex = 0;
            if (e.key === 'End') nextIndex = previewTabs.length - 1;

            if (nextIndex !== -1) {
                e.preventDefault();
                previewTabs[nextIndex].focus();
                activatePreviewTab(previewTabs[nextIndex]);
            }
        });
    });

    /* ==========================================================================
       Resume Download Handler (no broken link / no 404 console error)
       ========================================================================== */
    const resumeTriggers = document.querySelectorAll('.js-resume-trigger');
    const resumeModal = document.getElementById('resumeModal');
    const resumeModalClose = document.getElementById('resumeModalClose');
    const resumeModalDismiss = document.getElementById('resumeModalDismiss');
    let lastFocusedTrigger = null;

    function openResumeModal(trigger) {
        if (!resumeModal) return;
        lastFocusedTrigger = trigger || null;
        resumeModal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (resumeModalClose) resumeModalClose.focus();
    }

    function closeResumeModal() {
        if (!resumeModal) return;
        resumeModal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocusedTrigger) lastFocusedTrigger.focus();
    }

    resumeTriggers.forEach((trigger) => {
        if (RESUME_CONFIG.available) {
            trigger.setAttribute('href', RESUME_CONFIG.path);
            trigger.setAttribute('download', RESUME_CONFIG.filename);
            trigger.removeAttribute('aria-haspopup');
        } else {
            trigger.setAttribute('aria-haspopup', 'dialog');
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                openResumeModal(trigger);
            });
        }
    });

    if (resumeModal) {
        if (resumeModalClose) resumeModalClose.addEventListener('click', closeResumeModal);
        if (resumeModalDismiss) resumeModalDismiss.addEventListener('click', closeResumeModal);

        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) closeResumeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !resumeModal.hidden) {
                closeResumeModal();
            }
        });
    }

    /* ==========================================================================
       GSAP Entrance & Parallax Animations
       ========================================================================== */
    if (hasGsap && !prefersReducedMotion) {
        const heroTimeline = gsap.timeline({ defaults: { clearProps: 'transform' } });

        heroTimeline
            .from('.hero-text-giant', {
                y: 80,
                opacity: 0,
                duration: 1.3,
                ease: 'power4.out'
            })
            .from('.portrait-card', {
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: 'back.out(1.4)'
            }, '-=0.95')
            .from('.hero-heading, .hero-role-line, .hero-subheadline', {
                x: 40,
                opacity: 0,
                duration: 0.75,
                stagger: 0.14,
                ease: 'power3.out'
            }, '-=0.7')
            .from('.hero-caption, .status-indicator, .hero-cta-group', {
                y: 20,
                opacity: 0,
                duration: 0.55,
                stagger: 0.08,
                ease: 'power2.out'
            }, '-=0.35')
            .from('.social-icon-btn, .social-line', {
                scale: 0,
                opacity: 0,
                duration: 0.45,
                stagger: 0.08,
                ease: 'back.out(1.4)'
            }, '-=0.4');

        if (typeof ScrollTrigger !== 'undefined') {
            gsap.utils.toArray('.radial-glow').forEach((glow, i) => {
                gsap.to(glow, {
                    yPercent: (i + 1) * 18,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: 'body',
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: true
                    }
                });
            });
        }
    }
});
