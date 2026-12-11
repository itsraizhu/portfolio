/**
 * PORTFOLIO MOTION & SHARED ELEMENT TRANSITION ENGINE
 * High-fidelity implementation of continuous single portrait card motion,
 * 3D Y-axis flip, Lenis smooth scrolling, text opacity scrub, and modals.
 */

function initMainPortfolio() {
  window.initMainPortfolio = initMainPortfolio;
  let activeScrollTween = null;
  let isManualScrolling = false;
  let manualScrollTimer = null;

  // Register GSAP ScrollToPlugin if loaded
  if (typeof gsap !== 'undefined' && typeof ScrollToPlugin !== 'undefined') {
    try { gsap.registerPlugin(ScrollToPlugin); } catch(e) {}
  }

  /**
   * GSAP Smooth Scrolling Engine
   * - Duration: 1.1s (crisp, responsive glide with immediate response)
   * - Easing: "power3.out" (instant initial glide surge "tuing" + creamy feathered deceleration)
   * - Offset: 50px (offsetY: 50) agar judul section tidak terpotong navbar
   * - overwrite: "auto"
   */
  const scrollToSection = (selector, customOffsetY = 50, customDuration = 1.1) => {
    let target = null;
    if (typeof selector === 'string') {
      target = document.querySelector(selector);
      // Support #about alias mapping to #bio
      if (!target && (selector === '#about' || selector === '#bio')) {
        target = document.getElementById('bio') || document.getElementById('about');
      }
    } else if (selector instanceof HTMLElement) {
      target = selector;
    }

    if (!target) return;

    // Enforce instant scroll coordinates on GPU compositor without native fighting
    document.documentElement.style.scrollBehavior = 'auto';

    isManualScrolling = true;
    if (manualScrollTimer) clearTimeout(manualScrollTimer);

    if (activeScrollTween) {
      activeScrollTween.kill();
      activeScrollTween = null;
    }

    const duration = customDuration !== undefined ? customDuration : 1.1;
    const offsetY = customOffsetY !== undefined ? customOffsetY : 50;

    if (typeof gsap !== 'undefined') {
      // Ensure ScrollToPlugin is registered
      if (typeof ScrollToPlugin !== 'undefined') {
        try { gsap.registerPlugin(ScrollToPlugin); } catch (e) {}
      }

      const hasScrollTo = typeof ScrollToPlugin !== 'undefined' || (gsap.core && gsap.core.globals && gsap.core.globals().ScrollToPlugin);

      if (hasScrollTo) {
        activeScrollTween = gsap.to(window, {
          duration: duration,
          scrollTo: { y: target, offsetY: offsetY, autoKill: false },
          ease: "power3.out", // Instant initial glide ("tuing") + creamy feathered deceleration
          overwrite: "auto",
          onStart: () => {
            isManualScrolling = true;
          },
          onComplete: () => {
            activeScrollTween = null;
            isManualScrolling = false;
          }
        });
      } else {
        // High-precision fallback using GSAP tween with identical curve
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
        const elementRect = target.getBoundingClientRect();
        const targetY = Math.max(0, Math.round(elementRect.top + currentScrollY - offsetY));
        const scrollObj = { y: currentScrollY };

        activeScrollTween = gsap.to(scrollObj, {
          y: targetY,
          duration: duration,
          ease: "power3.out",
          overwrite: "auto",
          onStart: () => {
            isManualScrolling = true;
          },
          onUpdate: () => {
            window.scrollTo(0, Math.max(0, scrollObj.y));
          },
          onComplete: () => {
            activeScrollTween = null;
            isManualScrolling = false;
            window.scrollTo(0, targetY);
          }
        });
      }

      manualScrollTimer = setTimeout(() => {
        isManualScrolling = false;
      }, (duration * 1000) + 60);
    } else {
      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
      const elementRect = target.getBoundingClientRect();
      const targetY = Math.max(0, Math.round(elementRect.top + currentScrollY - offsetY));
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      manualScrollTimer = setTimeout(() => {
        isManualScrolling = false;
      }, 1100);
    }
  };

  function smoothScrollToTarget(targetEl, offset = 50, customDuration = 1.1) {
    scrollToSection(targetEl, offset, customDuration);
  }

  window.scrollToSection = scrollToSection;
  window.smoothScrollToTarget = smoothScrollToTarget;

  // Navigation Modal helpers (if legacy modal exists)
  const menuTrigger = document.getElementById('navMenuTrigger');
  const modalBackdrop = document.getElementById('navModalBackdrop');
  const modalClose = document.getElementById('navModalClose');

  function openNavModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeNavModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  if (menuTrigger) {
    menuTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      openNavModal();
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeNavModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeNavModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNavModal();
  });

  // =========================================================================
  // FLOATING GLASS PILL NAVBAR — LIQUID ELASTIC PILL ENGINE & SCROLLSPY
  // =========================================================================
  const floatingNavbar = document.getElementById('floatingPillNavbar');
  const navBrandLogo = document.getElementById('navBrandLogo');
  const navbarNavLinks = document.getElementById('navbarNavLinks');
  const navbarActivePill = document.getElementById('navbarActivePill');
  const navLinks = document.querySelectorAll('.navbar-link');

  // Liquid Elastic Pill State
  let currentActiveLink = null;
  const pillBox = { left: 0, right: 0, targetWidth: 0 };
  let pillTweenLeft = null;
  let pillTweenRight = null;
  let isPillInitialized = false;

  function applyPill() {
    if (!navbarActivePill) return;
    const currentLeft = pillBox.left;
    const currentWidth = Math.max(16, pillBox.right - pillBox.left);
    const targetW = pillBox.targetWidth || currentWidth;

    // Organic volume preservation (subtle compression while stretching)
    const stretchRatio = Math.max(1, currentWidth / targetW);
    const squishY = Math.max(0.9, 1 - (stretchRatio - 1) * 0.08);

    navbarActivePill.style.transform = `translate3d(${currentLeft}px, 0, 0) scaleY(${squishY})`;
    navbarActivePill.style.width = `${currentWidth}px`;
  }

  function moveLiquidPill(targetLink, animate = true) {
    if (!targetLink || !navbarActivePill || !navbarNavLinks) return;

    const targetLeft = targetLink.offsetLeft;
    const targetWidth = targetLink.offsetWidth;
    if (!targetWidth) return;

    const targetRight = targetLeft + targetWidth;
    pillBox.targetWidth = targetWidth;

    // Update active class on links
    navLinks.forEach(item => {
      item.classList.toggle('active', item === targetLink);
    });
    currentActiveLink = targetLink;

    // First time initialization: snap instantly without delay
    if (!animate || !isPillInitialized) {
      if (pillTweenLeft) pillTweenLeft.kill();
      if (pillTweenRight) pillTweenRight.kill();
      pillBox.left = targetLeft;
      pillBox.right = targetRight;
      applyPill();
      isPillInitialized = true;
      navbarActivePill.style.opacity = '1';
      return;
    }

    navbarActivePill.style.opacity = '1';

    // Cancel in-flight edge tweens for fluid interruption
    if (pillTweenLeft) pillTweenLeft.kill();
    if (pillTweenRight) pillTweenRight.kill();

    const movingRight = targetLeft >= pillBox.left;

    if (movingRight) {
      pillTweenRight = gsap.to(pillBox, {
        right: targetRight,
        duration: 0.44,
        ease: "power2.out",
        onUpdate: applyPill
      });

      pillTweenLeft = gsap.to(pillBox, {
        left: targetLeft,
        duration: 0.65,
        delay: 0.06,
        ease: "back.out(1.35)",
        onUpdate: applyPill
      });
    } else {
      pillTweenLeft = gsap.to(pillBox, {
        left: targetLeft,
        duration: 0.44,
        ease: "power2.out",
        onUpdate: applyPill
      });

      pillTweenRight = gsap.to(pillBox, {
        right: targetRight,
        duration: 0.65,
        delay: 0.06,
        ease: "back.out(1.35)",
        onUpdate: applyPill
      });
    }
  }

  // Expand / collapse helper functions with real DOM lookup
  function expandNavbar() {
    const navbar = document.getElementById('floatingPillNavbar');
    const brandBtn = document.getElementById('navBrandLogo');
    if (!navbar) return;
    navbar.classList.remove('is-collapsed');
    navbar.classList.add('nav-expanded');
    if (brandBtn) brandBtn.setAttribute('aria-expanded', 'true');

    // Re-align liquid active indicator after animation opens
    setTimeout(() => {
      const activeLink = navbar.querySelector('.navbar-link.active') || navbar.querySelector('.navbar-link');
      if (activeLink && typeof moveLiquidPill === 'function') {
        moveLiquidPill(activeLink, false);
      }
    }, 50);
  }

  function collapseNavbar() {
    const navbar = document.getElementById('floatingPillNavbar');
    const brandBtn = document.getElementById('navBrandLogo');
    if (!navbar) return;
    navbar.classList.remove('nav-expanded');
    navbar.classList.add('is-collapsed');
    if (brandBtn) brandBtn.setAttribute('aria-expanded', 'false');
  }

  function toggleNavbarMenu() {
    const navbar = document.getElementById('floatingPillNavbar');
    if (!navbar) return;
    if (navbar.classList.contains('nav-expanded')) {
      collapseNavbar();
    } else {
      expandNavbar();
    }
  }

  // Direct click handler on brand logo button ("latasya.")
  if (navBrandLogo) {
    navBrandLogo.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleNavbarMenu();
    });
  }

  // Direct click handler on navbar capsule when collapsed
  if (floatingNavbar) {
    floatingNavbar.addEventListener('click', (e) => {
      if (floatingNavbar.classList.contains('is-collapsed')) {
        e.preventDefault();
        e.stopPropagation();
        expandNavbar();
      }
    });
  }

  // Direct click handler for each navbar section link
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        e.stopPropagation();
        moveLiquidPill(link, true);
        if (window.innerWidth <= 768) {
          setTimeout(collapseNavbar, 250);
        }
        scrollToSection(href, 50, 1.1);
      }
    });
  });

  // Direct CTA handlers for Hero buttons: immediate response, zero loading, buttery glide
  const heroBtnProjects = document.getElementById('heroBtnViewProjects');
  const heroBtnExp = document.getElementById('heroBtnViewExperience');
  if (heroBtnProjects) {
    heroBtnProjects.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      scrollToSection('#projects', 50, 1.1);
    });
  }
  if (heroBtnExp) {
    heroBtnExp.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      scrollToSection('#experience', 50, 1.1);
    });
  }

  // Ensure only ONE global click listener is registered on document
  if (window.__portfolioGlobalClickHandler) {
    document.removeEventListener('click', window.__portfolioGlobalClickHandler);
  }

  window.__portfolioGlobalClickHandler = function (e) {
    // 1. Toggle "latasya." brand logo OR clicking anywhere on the collapsed navbar pill
    const brandBtn = e.target.closest('#navBrandLogo, .navbar-brand-logo');
    const collapsedPill = e.target.closest('.floating-pill-navbar.is-collapsed');

    if (brandBtn || collapsedPill) {
      e.preventDefault();
      e.stopPropagation();
      toggleNavbarMenu();
      return;
    }

    // 2. Click on Continuous Portrait Card -> glides directly to #bio or #hero
    const portraitCard = e.target.closest('#sharedContinuousCard, .shared-continuous-card, #flipperInnerCard');
    if (portraitCard) {
      e.preventDefault();
      e.stopPropagation();

      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(portraitCard, { scale: 0.96 }, { scale: 1, duration: 0.25, ease: "power2.out" });
      }

      if (currentScrollY < 200) {
        scrollToSection('#bio', 50, 1.1);
      } else {
        scrollToSection('#hero', 0, 1.1);
      }
      return;
    }

    // 3. Smooth Scroll for all remaining in-page anchor links
    const anchor = e.target.closest('a[href^="#"], .pill-action-btn[href^="#"], .footer-nav-link[href^="#"], .nav-modal-item[href^="#"]');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        e.stopPropagation();

        if (typeof closeNavModal === 'function') {
          closeNavModal();
        }

        const sectionName = href.replace('#', '');
        const matchingNavLink = document.querySelector(`.navbar-link[data-section="${sectionName}"]`);
        if (matchingNavLink) {
          moveLiquidPill(matchingNavLink, true);
        }

        scrollToSection(href, 50, 1.1);
        return;
      }
    }

    // 4. Click outside navbar when expanded -> collapse smoothly
    const navbar = document.getElementById('floatingPillNavbar');
    if (navbar && navbar.classList.contains('nav-expanded')) {
      if (!navbar.contains(e.target)) {
        collapseNavbar();
      }
    }
  };

  document.addEventListener('click', window.__portfolioGlobalClickHandler);

  window.scrollToSection = scrollToSection;
  window.smoothScrollToTarget = smoothScrollToTarget;
  window.toggleNavbarMenu = toggleNavbarMenu;
  window.expandNavbar = expandNavbar;
  window.collapseNavbar = collapseNavbar;

  // Scrollspy: update active indicator link based on section in view
  const sectionIds = ['hero', 'bio', 'experience', 'skills', 'projects', 'contact'];
  const trackedSections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  function handleScrollSpy() {
    if (isManualScrolling || !trackedSections.length) return;

    const scrollY = window.scrollY || window.pageYOffset;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // Threshold trigger position at 35% from the top
    const triggerPos = scrollY + windowHeight * 0.35;

    let currentSectionId = trackedSections[0].id;
    for (let i = 0; i < trackedSections.length; i++) {
      const section = trackedSections[i];
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (triggerPos >= sectionTop && triggerPos < sectionTop + sectionHeight) {
        currentSectionId = section.id;
        break;
      } else if (triggerPos >= sectionTop) {
        currentSectionId = section.id;
      }
    }

    let targetSectionId = currentSectionId;
    if (currentSectionId === 'hero') targetSectionId = 'bio';

    const matchingItem = document.querySelector(`.navbar-link[data-section="${targetSectionId}"]`);
    if (matchingItem && matchingItem !== currentActiveLink) {
      moveLiquidPill(matchingItem, true);
    }
  }

  // -------------------------------------------------------------------------
  // INITIAL STATE:
  // Starts compact / collapsed (only "latasya." brand pill).
  // Remains collapsed until the user explicitly clicks the "latasya." pill.
  // -------------------------------------------------------------------------
  if (floatingNavbar) {
    floatingNavbar.classList.add('is-collapsed');
    floatingNavbar.classList.remove('nav-expanded');
    if (navBrandLogo) navBrandLogo.setAttribute('aria-expanded', 'false');
  }

  // -------------------------------------------------------------------------
  // INTERACTIVE SCROLL BEHAVIOR:
  // - Scroll down: Navbar slides up out of view (is-hidden)
  // - Scroll up: Navbar immediately slides back down into view
  // Lightweight RAF scroll listener with threshold prevents jitter
  // -------------------------------------------------------------------------
  let lastScrollTop = window.scrollY || 0;
  let scrollTicking = false;
  const SCROLL_THRESHOLD = 6;

  function handleNavbarScrollHide() {
    if (!floatingNavbar || isManualScrolling) return;

    const currentScrollY = window.scrollY || window.pageYOffset;
    const delta = currentScrollY - lastScrollTop;

    if (currentScrollY <= 40) {
      // Near top of page: always reveal
      floatingNavbar.classList.remove('is-hidden');
    } else if (Math.abs(delta) >= SCROLL_THRESHOLD) {
      if (delta > 0 && currentScrollY > 100) {
        // Scrolling down: slide up out of view
        floatingNavbar.classList.add('is-hidden');
      } else if (delta < 0) {
        // Scrolling up even slightly: slide back down into view
        floatingNavbar.classList.remove('is-hidden');
      }
    }

    lastScrollTop = Math.max(0, currentScrollY);
    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(handleNavbarScrollHide);
      scrollTicking = true;
    }
    handleScrollSpy();
  }, { passive: true });

  // Initialize pill position after layout is settled
  setTimeout(() => {
    const activeLink = document.querySelector('.navbar-link.active') || navLinks[0];
    if (activeLink) {
      moveLiquidPill(activeLink, false);
    }
  }, 120);

  window.addEventListener('resize', () => {
    if (currentActiveLink) {
      moveLiquidPill(currentActiveLink, false);
    }
  }, { passive: true });

  window.addEventListener('portfolioLanguageChange', () => {
    setTimeout(() => {
      const activeLink = document.querySelector('.navbar-link.active') || currentActiveLink;
      if (activeLink) {
        moveLiquidPill(activeLink, false);
      }
    }, 40);
  });

  // 3. CONTINUOUS SHARED PORTRAIT CARD & GSAP SCROLL ANIMATIONS
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      limitCallbacks: true,
      syncInterval: 30,
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize"
    });

    const sharedCard = document.getElementById('sharedContinuousCard');
    const flipperInner = document.getElementById('flipperInnerCard');
    const heroAnchor = document.getElementById('heroCardAnchor');
    const bioPlaceholder = document.getElementById('bioCardPlaceholder');
    const heroBioStage = document.getElementById('heroBioStage');

    // Function to position the single card precisely over heroCardAnchor initially
    function setupCardInitialPosition() {
      if (!sharedCard || !heroAnchor || !heroBioStage) return;
      // Guard: Jangan pernah mereset posisi awal kartu jika user sudah/sedang scroll ke bawah
      if (window.scrollY > 10) return;

      const stageRect = heroBioStage.getBoundingClientRect();
      const anchorRect = heroAnchor.getBoundingClientRect();

      // Guard: jangan override jika layout belum siap (misal 0 width/height)
      if (!anchorRect.width || !anchorRect.height) return;

      const initialTop = anchorRect.top - stageRect.top;

      gsap.set(sharedCard, {
        top: initialTop,
        left: '50%',
        xPercent: -50,
        x: 0,
        y: 0,
        width: anchorRect.width,
        height: anchorRect.height,
        scale: 1,
        opacity: 1,
        visibility: 'visible',
        pointerEvents: 'auto',
      });
      if (flipperInner) {
        gsap.set(flipperInner, {
          rotateY: 0,
          opacity: 1,
          visibility: 'visible'
        });
      }
    }

    // 3.1 Center-Expanding Neon & Hero Text Reveal (Gradual Bloom & Permanently Locked ON)
    let isNeonFullyLit = false;

    function lockNeonFullyLit() {
      if (isNeonFullyLit) return;
      isNeonFullyLit = true;

      const stage = document.getElementById('neonRevealStage');
      const fixture = document.getElementById('neonTubeFixture');
      const activeTube = document.getElementById('neonTubeActive');
      const spark = document.getElementById('neonCenterSpark');
      const lightProjection = document.getElementById('neonLightProjection');
      const beam = document.getElementById('neonVolumetricBeam');
      const cone = document.getElementById('neonSpotlightCone');
      const heroRevealWrapper = document.getElementById('heroRevealWrapper');
      const heroTypography = document.querySelector('.hero-giant-typography');
      const stageContainer = document.getElementById('heroBioStage');

      if (!fixture) return;

      // Lock classes permanently (No scroll reversal allowed)
      if (stageContainer) {
        stageContainer.classList.remove('neon-opening-bloom');
        stageContainer.classList.add('is-fully-lit');
      }

      if (stage) {
        stage.classList.remove('neon-opening-bloom');
        stage.classList.add('is-fully-lit');
        stage.style.setProperty('--neon-cone-opacity', '0.78');
        stage.style.setProperty('--neon-beam-opacity', '0.95');
        stage.style.setProperty('--neon-tube-opacity', '1');
      }

      fixture.classList.remove('is-sparking');
      fixture.classList.add('is-fully-lit', 'is-humming');

      if (lightProjection) {
        lightProjection.classList.add('is-fully-lit', 'is-humming');
        lightProjection.style.transform = 'translateX(-50%)';
        lightProjection.style.opacity = '1';
      }

      if (activeTube) {
        activeTube.style.transform = 'translateX(-50%)';
        activeTube.style.width = '100%';
        activeTube.style.opacity = '1';
      }

      if (spark) {
        spark.style.display = 'none';
      }

      if (cone) {
        cone.classList.add('is-fully-lit');
        cone.style.opacity = '0.78';
      }

      if (beam) {
        beam.classList.add('is-fully-lit');
        beam.style.opacity = '0.95';
      }

      if (heroRevealWrapper) {
        heroRevealWrapper.classList.add('is-revealed');
        heroRevealWrapper.style.maskImage = 'none';
        heroRevealWrapper.style.webkitMaskImage = 'none';
        heroRevealWrapper.style.opacity = '1';
        heroRevealWrapper.style.filter = 'none';
      }

      if (heroTypography) {
        heroTypography.classList.add('is-fully-lit');
        heroTypography.style.opacity = '1';
        heroTypography.style.textShadow = '0 0 8px rgba(220, 235, 255, 0.75), 0 0 18px rgba(147, 197, 253, 0.55), 0 0 35px rgba(59, 130, 246, 0.65), 0 0 60px rgba(27, 59, 115, 0.80), 0 0 95px rgba(19, 39, 74, 0.75), 0 0 140px rgba(12, 24, 46, 0.60)';
      }

      if (sharedCard) {
        sharedCard.classList.add('is-fully-lit');
        gsap.set(sharedCard, { opacity: 1 });
      }

      if (window.scrollY <= 10) {
        setupCardInitialPosition();
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      }
    }

    function initNeonReveal() {
      if (sharedCard) {
        sharedCard.style.opacity = '1';
        sharedCard.style.visibility = 'visible';
      }
      if (flipperInner) {
        flipperInner.style.opacity = '1';
        flipperInner.style.visibility = 'visible';
      }
      if (isNeonFullyLit) return;

      const stage = document.getElementById('neonRevealStage');
      const fixture = document.getElementById('neonTubeFixture');
      const stageContainer = document.getElementById('heroBioStage');

      if (!fixture) return;

      // If page was already scrolled down on initial load (e.g. reload or anchor link)
      if (window.scrollY > 80) {
        lockNeonFullyLit();
        return;
      }

      // Initial position for card
      setupCardInitialPosition();

      // Trigger gradual CSS keyframe bloom across heroBioStage and neon stage
      if (stageContainer) {
        stageContainer.classList.add('neon-opening-bloom');
      }
      if (stage) {
        stage.classList.add('neon-opening-bloom');
      }

      // After 2.0s gradual bloom completes, lock fully lit and humming
      const bloomTimeout = setTimeout(() => {
        lockNeonFullyLit();
      }, 2050);

      // Scroll handler: only lock early if user scrolls significantly (> 80px)
      const earlyScrollHandler = () => {
        if (window.scrollY > 80 && !isNeonFullyLit) {
          clearTimeout(bloomTimeout);
          lockNeonFullyLit();
          window.removeEventListener('scroll', earlyScrollHandler);
        }
      };
      window.addEventListener('scroll', earlyScrollHandler, { passive: true });
    }

    setupCardInitialPosition();
    initNeonReveal();

    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (window.scrollY <= 10) setupCardInitialPosition();
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      });
    }

    window.addEventListener('load', () => {
      if (window.scrollY <= 10) setupCardInitialPosition();
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    });

    window.addEventListener('resize', () => {
      if (window.scrollY <= 10) setupCardInitialPosition();
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    });

    window.addEventListener('portfolioLanguageChange', () => {
      setTimeout(() => {
        if (window.scrollY <= 10) setupCardInitialPosition();
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      }, 60);
    });

    // ============================================================================
    // 1. KARTU FOTO: SMOOTH SCRUB FLIP (MAJU-MUNDUR MENGIKUTI SCROLL & SLOW MOTION)
    // ============================================================================
    let cardFlipTimeline = null;
    function initCardFlipScrub() {
      const cardFlipper = document.querySelector('#flipperInnerCard, .flipper-inner-card') || document.querySelector('.shared-continuous-card, .profile-flip-card');
      const triggerSection = document.getElementById('heroBioStage') || document.querySelector('#hero, .card-flipper-section, .hero-profile-section, #about');
      const sharedCard = document.getElementById('sharedContinuousCard') || document.querySelector('.shared-continuous-card');
      const heroAnchor = document.getElementById('heroCardAnchor');
      const bioPlaceholder = document.getElementById('bioCardPlaceholder');

      if (!cardFlipper || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

      // Hapus ScrollTrigger lama jika sudah ada agar tidak bentrok
      const existingTriggers = ScrollTrigger.getAll();
      existingTriggers.forEach(st => {
        if (st.trigger === cardFlipper || st.trigger === sharedCard || st.trigger === triggerSection || st.trigger === '#hero' || (st.vars && st.vars.id === 'cardFlipScrub')) {
          st.kill();
        }
      });

      if (cardFlipTimeline) {
        if (cardFlipTimeline.scrollTrigger) {
          cardFlipTimeline.scrollTrigger.kill();
        }
        cardFlipTimeline.kill();
        cardFlipTimeline = null;
      }

      // Pastikan preserve-3d aktif
      gsap.set(cardFlipper, {
        transformStyle: 'preserve-3d',
        transformOrigin: 'center center',
      });
      if (sharedCard && sharedCard !== cardFlipper) {
        gsap.set(sharedCard, {
          transformStyle: 'preserve-3d',
          transformOrigin: 'center center'
        });
      }

      // Gunakan GSAP Timeline dengan scrub murni & fase HOLD agar foto menghadap depan penuh saat di Bio
      if (sharedCard && heroAnchor && bioPlaceholder) {
        cardFlipTimeline = gsap.timeline({
          id: 'cardFlipScrub',
          scrollTrigger: {
            trigger: triggerSection || '#heroBioStage',
            start: 'top top',
            endTrigger: '#bio',
            end: 'bottom center', // Memberikan jarak scroll panjang & luas
            scrub: 1.2,           // Scrub mulus, menyerap hentakan scroll agar buttery smooth
            pin: false,
            invalidateOnRefresh: true,
          }
        });

        // 1. Continuous Glide: Hero Anchor -> Bio Placeholder
        // Menggunakan power1.inOut agar meluncur pelan-pelan di awal scroll dan tidak menyentak
        // Mendarat presisi di bioCardPlaceholder pada progress 0.70
        cardFlipTimeline.to(sharedCard, {
          y: () => {
            const anchorR = heroAnchor.getBoundingClientRect();
            const targetR = bioPlaceholder.getBoundingClientRect();
            const anchorCenterY = anchorR.top + anchorR.height / 2;
            const targetCenterY = targetR.top + targetR.height / 2;
            return targetCenterY - anchorCenterY;
          },
          x: () => {
            const anchorR = heroAnchor.getBoundingClientRect();
            const targetR = bioPlaceholder.getBoundingClientRect();
            const anchorCenterX = anchorR.left + anchorR.width / 2;
            const targetCenterX = targetR.left + targetR.width / 2;
            return targetCenterX - anchorCenterX;
          },
          scale: () => {
            return bioPlaceholder.offsetWidth / heroAnchor.offsetWidth;
          },
          duration: 0.70,
          ease: 'power1.inOut',
        }, 0);

        // 2. 3D Flip: 0deg (Hero avatar) -> 180deg (Portrait photo front)
        // Dimulai pelan-pelan, berputar halus, dan SUDAH MENGHADAP LURUS KE DEPAN (180°)
        // tepat saat kartu tiba di placeholder Bio (progress 0.68)
        cardFlipTimeline.to(cardFlipper, {
          rotationY: 180,
          duration: 0.68,
          ease: 'power1.inOut',
        }, 0);

        // 3. FASE DIAM / HOLDING WINDOW (Progress 0.70 -> 1.00):
        // Kartu terkunci diam di bioCardPlaceholder dengan foto 100% menghadap lurus ke depan
        // Memberikan momen yang stabil dan jelas bagi user saat melihat foto Nabila secara datar
        cardFlipTimeline.to({}, {
          duration: 0.30,
        }, 0.70);
      } else {
        // Fallback standalone flip dengan fase hold
        cardFlipTimeline = gsap.timeline({
          id: 'cardFlipScrub',
          scrollTrigger: {
            trigger: triggerSection || cardFlipper,
            start: 'top bottom',
            end: 'bottom center',
            scrub: 1.2,
            pin: false,
            invalidateOnRefresh: true,
          }
        });

        cardFlipTimeline.to(cardFlipper, {
          rotationY: 180,
          duration: 0.68,
          ease: 'power1.inOut',
        }, 0);

        cardFlipTimeline.to({}, {
          duration: 0.32,
        }, 0.68);
      }
    }

    window.initCardFlipScrub = initCardFlipScrub;
    initCardFlipScrub();

    // ============================================================================
    // 2. TEKS FILOSOFI: WORD-BY-WORD SCRUB (SMOOTH & FULL REVERSIBLE)
    // ============================================================================
    let philosophyScrubTween = null;
    function initPhilosophyScrub() {
      const philosophyText = document.querySelector(
        '.philosophy-quote, .hero-statement p, .brand-intro-section p, #philosophyScrubText, .scrub-text-display'
      );
      if (!philosophyText || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

      if (philosophyScrubTween) {
        if (philosophyScrubTween.scrollTrigger) {
          philosophyScrubTween.scrollTrigger.kill();
        }
        philosophyScrubTween.kill();
        philosophyScrubTween = null;
      }

      // Bungkus tiap kata ke dalam span jika belum ada
      let wordSpans = philosophyText.querySelectorAll('.word-span, .scrub-word');
      if (!wordSpans || wordSpans.length === 0) {
        const words = philosophyText.innerText.trim().split(/\s+/);
        philosophyText.innerHTML = words
          .map(word => `<span class="word-span" style="opacity: 0.15; display: inline-block; will-change: opacity, color, text-shadow;">${word}&nbsp;</span>`)
          .join('');
        wordSpans = philosophyText.querySelectorAll('.word-span');
      }

      if (wordSpans.length === 0) return;

      // Set keadaan awal redup
      gsap.set(wordSpans, {
        opacity: 0.15,
        color: 'rgba(220, 235, 255, 0.25)',
        textShadow: '0 0 0px rgba(220, 235, 255, 0)'
      });

      // Buat animasi teks menyala bertahap yang lambat & responsif terhadap scroll maju-mundur
      philosophyScrubTween = gsap.to(wordSpans, {
        opacity: 1,
        color: '#FFFFFF',
        textShadow: '0 0 16px rgba(220, 235, 255, 0.5)',
        stagger: {
          each: 0.08,
          from: 'start'
        },
        ease: 'none',
        scrollTrigger: {
          trigger: philosophyText,
          start: 'top 80%',    // Mulai saat teks masuk 80% viewport
          end: 'bottom 35%',   // Menyala sempurna saat sampai di 35% viewport
          scrub: 1.2,          // Nilai 1.5 membuat perpindahan antar kata terasa lembut
          invalidateOnRefresh: true,
          // Saat di-scroll ke atas, GSAP otomatis memudarkan kembali kata per kata ke 0.15
        }
      });
    }

    window.initPhilosophyScrub = initPhilosophyScrub;
    initPhilosophyScrub();

    window.addEventListener('portfolioLanguageChange', () => {
      // Re-bind GSAP scroll scrub to newly injected language spans
      setTimeout(initPhilosophyScrub, 40);
    });

    // 3.3 Scroll Reveals for Sections and Cards
    let scrollRevealTriggers = [];
    function initScrollReveals() {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

      // Clean up previous reveal triggers to avoid duplicates
      if (scrollRevealTriggers.length > 0) {
        scrollRevealTriggers.forEach(st => {
          try { st.kill(); } catch (e) {}
        });
        scrollRevealTriggers = [];
      }

      // Target top-level cards (Experience, Skills showcase, Projects)
      const revealCards = gsap.utils.toArray(
        '.project-card, .skills-arc-showcase, .experience-bento-panel, .experience-card, .bento-experience-card'
      );

      revealCards.forEach(card => {
        card.style.visibility = 'visible';

        // Check if element is already within viewport on initial render
        const rect = card.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

        if (isInViewport) {
          card.style.opacity = '1';
          gsap.set(card, { clearProps: 'all' });
          return;
        }

        const tween = gsap.fromTo(card,
          {
            opacity: 0,
            y: 32
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'all',
            onComplete: () => {
              gsap.set(card, { clearProps: 'all' });
              card.style.opacity = '1';
              card.style.visibility = 'visible';
            },
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              toggleActions: 'play none none none',
              once: true,
              onEnter: () => {
                card.style.visibility = 'visible';
              }
            }
          }
        );
        if (tween.scrollTrigger) scrollRevealTriggers.push(tween.scrollTrigger);
      });

      // 3.4 Projects & Experience Section Cursive Headers Smooth Cinematic Reveal
      const projectsHeader = document.querySelector('.projects-header-row');
      if (projectsHeader) {
        projectsHeader.style.visibility = 'visible';
        const tween = gsap.fromTo(projectsHeader,
          {
            opacity: 0,
            y: 24
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '#projects',
              start: 'top 86%',
              toggleActions: 'play none none none',
              once: true
            }
          }
        );
        if (tween.scrollTrigger) scrollRevealTriggers.push(tween.scrollTrigger);
      }

      const experienceHeader = document.querySelector('.experience-header-row');
      if (experienceHeader) {
        experienceHeader.style.visibility = 'visible';
        const tween = gsap.fromTo(experienceHeader,
          {
            opacity: 0,
            y: 24
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '#experience',
              start: 'top 86%',
              toggleActions: 'play none none none',
              once: true
            }
          }
        );
        if (tween.scrollTrigger) scrollRevealTriggers.push(tween.scrollTrigger);
      }

      // 3.5 Skills Section Cursive Header Reveal
      const skillsHeader = document.querySelector('.skills-header-row');
      if (skillsHeader) {
        skillsHeader.style.visibility = 'visible';
        const tween = gsap.fromTo(skillsHeader,
          {
            opacity: 0,
            y: 30,
            filter: 'blur(6px)'
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: '#skills',
              start: 'top 86%',
              toggleActions: 'play none none none',
              once: true
            }
          }
        );
        if (tween.scrollTrigger) scrollRevealTriggers.push(tween.scrollTrigger);
      }

      // 3.6 Career Timeline Track Line & Nodes Dynamic Scroll Animation
      const timelineWrapper = document.querySelector('.career-timeline-wrapper');
      const trackFill = document.getElementById('timelineTrackFill');
      const beacon = document.getElementById('timelineBeacon');
      const timelineDots = document.querySelectorAll('.timeline-node-dot');

      if (timelineWrapper && trackFill) {
        let timelineRafId = 0;
        const st = ScrollTrigger.create({
          trigger: timelineWrapper,
          start: 'top 75%',
          end: 'bottom 60%',
          scrub: 1.0,
          onUpdate: (self) => {
            const progress = Math.min(1, Math.max(0, self.progress));
            if (!timelineRafId) {
              timelineRafId = requestAnimationFrame(() => {
                timelineRafId = 0;
                trackFill.style.height = `${progress * 100}%`;
                if (beacon) {
                  beacon.style.top = `${progress * 100}%`;
                  beacon.style.opacity = progress > 0.02 && progress < 0.99 ? '1' : '0.2';
                }
                if (timelineDots[0]) {
                  timelineDots[0].classList.toggle('is-active', progress >= 0.08);
                }
                if (timelineDots[1]) {
                  timelineDots[1].classList.toggle('is-active', progress >= 0.62);
                }
              });
            }
          }
        });
        scrollRevealTriggers.push(st);
      }

      // 3.7 Hero Entrance Animation on Page Load (Safe query guards)
      const titleWords = document.querySelectorAll('.hero-giant-typography .title-word');
      if (titleWords.length > 0) {
        gsap.fromTo(titleWords,
          {
            opacity: 0,
            y: 35
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.4,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'all',
            delay: 0.15
          }
        );
      }

      const stars = document.querySelectorAll('.chromatic-star');
      if (stars.length > 0) {
        gsap.fromTo(stars,
          {
            scale: 0,
            opacity: 0
          },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: 'back.out(1.7)',
            clearProps: 'all',
            delay: 0.5
          }
        );
      }
    }

    window.initScrollReveals = initScrollReveals;

    function initPortfolioGSAP() {
      const activeCard = document.getElementById('sharedContinuousCard') || document.querySelector('.shared-continuous-card');
      if (activeCard) {
        activeCard.style.opacity = '1';
        activeCard.style.visibility = 'visible';
      }
      if (typeof setupCardInitialPosition === 'function' && window.scrollY <= 10) {
        setupCardInitialPosition();
      }
      if (typeof initCardFlipScrub === 'function') initCardFlipScrub();
      if (typeof initPhilosophyScrub === 'function') initPhilosophyScrub();
      if (typeof initScrollReveals === 'function') initScrollReveals();
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }

    window.initPortfolioGSAP = initPortfolioGSAP;
    initPortfolioGSAP();
  }

  // =========================================================================
  // HARDENED INTERSECTION OBSERVER REVEAL FALLBACK & WHEEL UNBLOCK
  // Ensures elements NEVER stay stuck dark if ScrollTrigger is delayed or on low-power devices
  // =========================================================================
  window.addEventListener('wheel', () => { }, { passive: true });
  window.addEventListener('touchmove', () => { }, { passive: true });

  function forceScrollTriggerRefresh() {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh(true);
    }
  }

  // Multi-stage trigger recalculation after DOM, fonts, and assets settle
  window.addEventListener('load', () => {
    forceScrollTriggerRefresh();
    setTimeout(forceScrollTriggerRefresh, 100);
    setTimeout(forceScrollTriggerRefresh, 450);
    setTimeout(forceScrollTriggerRefresh, 1200);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      setTimeout(forceScrollTriggerRefresh, 80);
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          target.classList.add('is-revealed');

          if (target.classList.contains('experience-bento-panel') ||
            target.classList.contains('bento-experience-card') ||
            target.classList.contains('project-card') ||
            target.classList.contains('skills-arc-showcase')) {
            target.style.opacity = '1';
            target.style.transform = 'translateY(0)';
            target.style.filter = 'none';
          }
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12
    });

    const fallbackSelectors = [
      '.experience-bento-panel',
      '.bento-experience-card',
      '.career-timeline-item',
      '.project-card',
      '.skills-arc-showcase'
    ];

    document.querySelectorAll(fallbackSelectors.join(', ')).forEach(el => {
      revealObserver.observe(el);
    });
  }


  // 4. Project Detail Modal & Mobile Device Mockup System
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const projectModalBox = document.getElementById('projectModalBox');
  const projectModalClose = document.getElementById('projectModalClose');
  const projectModalContent = document.getElementById('projectModalContent');
  const projectCards = document.querySelectorAll('.project-card[data-project-id]');

  // Full-Res Image Lightbox Preview Elements
  const screenLightboxBackdrop = document.getElementById('screenLightboxBackdrop');
  const screenLightboxImg = document.getElementById('screenLightboxImg');
  const screenLightboxCaption = document.getElementById('screenLightboxCaption');
  const screenLightboxClose = document.getElementById('screenLightboxClose');

  function openLightbox(imgSrc, captionText) {
    if (!screenLightboxBackdrop || !screenLightboxImg) return;
    screenLightboxImg.src = imgSrc;
    screenLightboxImg.alt = captionText || 'App Screenshot Preview';
    if (screenLightboxCaption) {
      screenLightboxCaption.textContent = captionText || '';
    }
    screenLightboxBackdrop.classList.add('is-open');
    screenLightboxBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!screenLightboxBackdrop) return;
    screenLightboxBackdrop.classList.remove('is-open');
    screenLightboxBackdrop.setAttribute('aria-hidden', 'true');
  }

  if (screenLightboxClose) {
    screenLightboxClose.addEventListener('click', closeLightbox);
  }
  if (screenLightboxBackdrop) {
    screenLightboxBackdrop.addEventListener('click', (e) => {
      if (e.target === screenLightboxBackdrop || e.target.classList.contains('screen-lightbox-box') || e.target.classList.contains('lightbox-img-wrap')) {
        closeLightbox();
      }
    });
  }

  let currentOpenProjectId = null;

  function openProjectModal(projectId) {
    if (projectId === 'brew-on') {
      const brewModal = document.getElementById('modal-brew-on');
      if (brewModal) {
        closeAllModals();
        brewModal.style.display = 'flex';
        brewModal.setAttribute('aria-hidden', 'false');
        brewModal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        return;
      }
    }

    const backdrop = document.getElementById('projectModalBackdrop') || (typeof projectModalBackdrop !== 'undefined' ? projectModalBackdrop : null);
    const content = document.getElementById('projectModalContent') || (typeof projectModalContent !== 'undefined' ? projectModalContent : null);
    const box = document.getElementById('projectModalBox') || (typeof projectModalBox !== 'undefined' ? projectModalBox : null);

    if (typeof PORTFOLIO_PROJECTS === 'undefined' || !backdrop || !content) {
      console.warn('Cannot open modal:', { hasProjects: typeof PORTFOLIO_PROJECTS !== 'undefined', backdrop, content });
      return;
    }
    closeAllModals();
    const rawProject = PORTFOLIO_PROJECTS.find(p => p.id === projectId || (p.aliases && p.aliases.includes(projectId)));
    if (!rawProject) return;

    currentOpenProjectId = rawProject.id;

    const currentLang = (window.PortfolioI18n && window.PortfolioI18n.getLanguage) ? window.PortfolioI18n.getLanguage() : (document.documentElement.getAttribute('lang') || 'en');
    const currentDict = (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[currentLang]) ? TRANSLATIONS[currentLang] : (typeof TRANSLATIONS !== 'undefined' ? TRANSLATIONS.en : {});

    const project = Object.assign({}, rawProject, (rawProject.i18n && rawProject.i18n[currentLang]) ? rawProject.i18n[currentLang] : {});

    // Toggle box layout mode based on mockup presence
    if (projectModalBox) {
      if (project.hasMobileMockup && project.tabs && project.tabs.length > 0) {
        projectModalBox.classList.add('has-mobile-mockup');
        projectModalBox.classList.remove('has-desktop-mockup');
      } else if ((project.hasDesktopMockup || project.hasXdrShowcase || project.hasAttendanceShowcase || project.hasK3Showcase) && project.tabs && project.tabs.length > 0) {
        projectModalBox.classList.add('has-desktop-mockup');
        projectModalBox.classList.remove('has-mobile-mockup');
      } else {
        projectModalBox.classList.remove('has-mobile-mockup');
        projectModalBox.classList.remove('has-desktop-mockup');
      }
    }

    if (project.hasMobileMockup && project.tabs && project.tabs.length > 0) {
      // -----------------------------------------------------------------------
      // MOBILE DEVICE MOCKUP MODAL (PET ADOPTION APP WITH TABS)
      // -----------------------------------------------------------------------
      let activeTabId = project.tabs[0].id; // Default: 'admin'

      function generatePhoneMockupsHTML(tabId) {
        const tabData = project.tabs.find(t => t.id === tabId) || project.tabs[0];
        return tabData.screens.map((screen, idx) => `
          <div class="phone-mockup-item" data-screen-id="${screen.id}" data-index="${idx}">
            <div class="smartphone-frame" data-src="${screen.image}" data-title="${screen.title}" data-subtitle="${screen.subtitle}" role="button" tabindex="0" aria-label="Inspect ${screen.title} screenshot">
              <div class="phone-chassis">
                <!-- Physical Side Buttons -->
                <div class="phone-side-btn btn-vol-up" aria-hidden="true"></div>
                <div class="phone-side-btn btn-vol-down" aria-hidden="true"></div>
                <div class="phone-side-btn btn-power" aria-hidden="true"></div>

                <!-- Phone Bezel & Screen -->
                <div class="phone-screen">
                  <!-- Modern Status Bar & Dynamic Island (Sleek physical notch overlay) -->
                  <div class="phone-status-bar" aria-hidden="true">
                    <div class="dynamic-island">
                      <span class="island-camera"></span>
                      <span class="island-sensor"></span>
                    </div>
                  </div>

                  <!-- Actual UI Screenshot Display -->
                  <div class="phone-viewport-window ${screen.fit === 'contain' ? 'is-contain' : ''}">
                    <img src="${screen.image}" alt="${screen.title}" class="phone-screen-img ${screen.fit === 'contain' ? 'fit-contain' : ''}" loading="lazy" />
                    <!-- Realistic Screen Light Sheen -->
                    <div class="phone-glare-overlay" aria-hidden="true"></div>
                    <!-- Hover Zoom Indicator -->
                    <div class="phone-inspect-cue" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        <line x1="11" y1="8" x2="11" y2="14"></line>
                        <line x1="8" y1="11" x2="14" y2="11"></line>
                      </svg>
                      <span>Click to inspect</span>
                    </div>
                  </div>

                  <!-- Bottom System Gesture Bar -->
                  <div class="phone-home-pill" aria-hidden="true"></div>
                </div>
              </div>
            </div>

            <!-- Screen Metadata Under Mockup -->
            <div class="mockup-screen-caption">
              <div class="caption-header-line">
                <span class="screen-order-badge">Screen 0${idx + 1}</span>
                <span class="screen-view-badge">${tabData.label}</span>
              </div>
              <h5 class="screen-caption-title">${screen.title}</h5>
              <p class="screen-caption-desc">${screen.subtitle}</p>
              ${screen.tags ? `
                <div class="screen-tags-group">
                  ${screen.tags.map(t => `<span class="screen-mini-tag">${t}</span>`).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `).join('');
      }

      projectModalContent.innerHTML = `
        <!-- Dynamic Island Header (Obsidian / Frosted Charcoal Glass) -->
        <div class="modal-dynamic-island-header">
          <div class="modal-dynamic-island">
            <h3 class="modal-island-title">${project.title}</h3>
            ${project.role ? `<span class="modal-island-role">${project.role}</span>` : ''}
          </div>
        </div>

        <!-- 2-Tab Switcher (Admin Panel vs Customer View) -->
        <div class="modal-tab-switcher-wrapper">
          <div class="modal-tabs-segmented-control" role="tablist" aria-label="Project Perspective Switcher">
            <button type="button" class="modal-tab-segment ${activeTabId === 'admin' ? 'is-active' : ''}" data-tab-id="admin" role="tab" aria-selected="${activeTabId === 'admin'}" id="tabBtnAdmin">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>${(project.tabs && project.tabs[0]) ? project.tabs[0].label : 'Admin Panel'}</span>
              <span class="tab-chip">3 Screens</span>
            </button>
            <button type="button" class="modal-tab-segment ${activeTabId === 'customer' ? 'is-active' : ''}" data-tab-id="customer" role="tab" aria-selected="${activeTabId === 'customer'}" id="tabBtnCustomer">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span>${(project.tabs && project.tabs[1]) ? project.tabs[1].label : 'Customer View'}</span>
              <span class="tab-chip">3 Screens</span>
            </button>
          </div>

          <div class="tab-context-banner" id="tabContextBanner">
            <span id="tabContextText">${project.tabs[0].description}</span>
          </div>
        </div>

        <!-- Horizontal Carousel for Smartphone Mockups -->
        <div class="mockup-carousel-container">
          <button type="button" class="carousel-nav-btn nav-arrow-prev" id="mockupPrevArrow" aria-label="Scroll screens left">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          <div class="mockup-carousel-viewport" id="mockupCarouselViewport" tabindex="0" role="region" aria-label="Smartphone Mockup Carousel (Use Left and Right arrow keys or drag to browse)">
            <div class="mockup-carousel-track" id="mockupCarouselTrack">
              ${generatePhoneMockupsHTML(activeTabId)}
            </div>
          </div>

          <button type="button" class="carousel-nav-btn nav-arrow-next" id="mockupNextArrow" aria-label="Scroll screens right">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>

        <!-- Project Overview & System Breakdown -->
        <div class="modal-section-block">
          <h4 class="modal-subheading">${currentDict.modal_about || 'About the Project'}</h4>
          <p class="modal-desc">${project.aboutText || project.description}</p>
        </div>

        <!-- Key Features / Completed Tasks -->
        ${project.features && project.features.length > 0 ? `
          <div class="modal-section-block">
            <h4 class="modal-subheading">${project.featuresHeading || currentDict.modal_highlights || 'Key Features'}</h4>
            <div class="modal-highlights-grid xdr-highlights-grid">
              ${project.features.map(f => {
        const parts = f.split(': ');
        const titlePart = parts.length > 1 ? parts[0] + ':' : '';
        const descPart = parts.length > 1 ? parts.slice(1).join(': ') : f;
        return `
                  <div class="modal-highlight-card modal-highlight-detailed">
                    <span class="modal-highlight-bullet" aria-hidden="true"></span>
                    <div class="modal-highlight-body">
                      ${titlePart ? `<strong class="modal-highlight-heading">${titlePart}</strong> ` : ''}
                      <span class="modal-highlight-text">${descPart}</span>
                    </div>
                  </div>
                `;
      }).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Technologies Used -->
        <div class="modal-section-block">
          <h4 class="modal-subheading">${currentDict.modal_tech_stack || 'Technologies Used'}</h4>
          <div class="modal-tech-pills">
            ${project.technologies.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
        </div>

        <!-- Bottom Action CTA -->
        <div class="modal-cta-row">
          ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener" class="pill-action-btn">GitHub Source ↗</a>` : ''}
          <button type="button" class="pill-action-btn" id="modalCloseActionBtn">${currentDict.modal_close || 'Close Window'}</button>
        </div>
      `;

      // Interactive Tab Switching
      const tabSegments = projectModalContent.querySelectorAll('.modal-tab-segment');
      const tabBannerText = document.getElementById('tabContextText');
      const trackElement = document.getElementById('mockupCarouselTrack');
      const viewportElement = document.getElementById('mockupCarouselViewport');

      function attachMockupZoomHandlers() {
        if (!trackElement) return;
        const frames = trackElement.querySelectorAll('.smartphone-frame');
        frames.forEach(frame => {
          frame.addEventListener('click', () => {
            const src = frame.getAttribute('data-src');
            const title = frame.getAttribute('data-title');
            const subtitle = frame.getAttribute('data-subtitle');
            openLightbox(src, `${title} — ${subtitle}`);
          });
          frame.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              frame.click();
            }
          });
        });
      }

      tabSegments.forEach(segment => {
        segment.addEventListener('click', () => {
          const targetTab = segment.getAttribute('data-tab-id');
          if (targetTab === activeTabId) return;
          activeTabId = targetTab;

          tabSegments.forEach(s => {
            const isActive = s.getAttribute('data-tab-id') === activeTabId;
            s.classList.toggle('is-active', isActive);
            s.setAttribute('aria-selected', isActive ? 'true' : 'false');
          });

          const tabData = project.tabs.find(t => t.id === activeTabId);
          if (tabBannerText && tabData) {
            tabBannerText.textContent = tabData.description;
          }

          if (trackElement) {
            trackElement.style.opacity = '0';
            trackElement.style.transform = 'translateY(10px)';
            setTimeout(() => {
              trackElement.innerHTML = generatePhoneMockupsHTML(activeTabId);
              attachMockupZoomHandlers();
              if (viewportElement) {
                viewportElement.scrollTo({ left: 0, behavior: 'smooth' });
              }
              updatePagination(0);
              trackElement.style.opacity = '1';
              trackElement.style.transform = 'translateY(0)';
            }, 180);
          }
        });
      });

      // Carousel Scroll Navigation
      const prevArrow = document.getElementById('mockupPrevArrow');
      const nextArrow = document.getElementById('mockupNextArrow');
      const paginationRow = document.getElementById('carouselPaginationRow');

      function getStepSize() {
        if (!viewportElement) return 320;
        const item = viewportElement.querySelector('.phone-mockup-item');
        return item ? item.offsetWidth + 24 : 320;
      }

      function updatePagination(activeIndex) {
        if (!paginationRow) return;
        const dots = paginationRow.querySelectorAll('.carousel-nav-dot');
        dots.forEach((dot, idx) => {
          dot.classList.toggle('is-active', idx === activeIndex);
        });
      }

      if (prevArrow && viewportElement) {
        prevArrow.addEventListener('click', () => {
          viewportElement.scrollBy({ left: -getStepSize(), behavior: 'smooth' });
        });
      }
      if (nextArrow && viewportElement) {
        nextArrow.addEventListener('click', () => {
          viewportElement.scrollBy({ left: getStepSize(), behavior: 'smooth' });
        });
      }

      if (viewportElement) {
        viewportElement.addEventListener('scroll', () => {
          const step = getStepSize();
          const currentSlide = Math.min(2, Math.max(0, Math.round(viewportElement.scrollLeft / step)));
          updatePagination(currentSlide);
        }, { passive: true });

        // Keyboard arrow navigation on viewport focus
        viewportElement.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            viewportElement.scrollBy({ left: -getStepSize(), behavior: 'smooth' });
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            viewportElement.scrollBy({ left: getStepSize(), behavior: 'smooth' });
          }
        });
      }

      if (paginationRow && viewportElement) {
        const dots = paginationRow.querySelectorAll('.carousel-nav-dot');
        dots.forEach((dot, idx) => {
          dot.addEventListener('click', () => {
            viewportElement.scrollTo({ left: idx * getStepSize(), behavior: 'smooth' });
          });
        });
      }

      attachMockupZoomHandlers();

    } else if (project.hasDesktopMockup && project.tabs && project.tabs.length > 0) {
      // -----------------------------------------------------------------------
      // DESKTOP BROWSER MOCKUP MODAL (CAMPUS IT HELPDESK & INFRASTRUCTURE MONITORING)
      // -----------------------------------------------------------------------
      let activeDesktopTabId = project.tabs[0].id; // Default: 'monitoring'

      function renderDesktopMockupContent(tabId) {
        const tab = project.tabs.find(t => t.id === tabId) || project.tabs[0];
        return `
          <!-- Realistic Laptop / Browser Window Mockup Frame -->
          <div class="browser-mockup-frame" data-src="${tab.image}" data-title="${tab.title}" data-subtitle="${tab.description}" role="button" tabindex="0" aria-label="Inspect ${tab.title} full-resolution screenshot">
            <!-- Browser Window Header Bar -->
            <div class="browser-header-bar">
              <!-- Window Traffic Light Control Dots -->
              <div class="browser-window-controls" aria-hidden="true">
                <span class="window-dot dot-close"></span>
                <span class="window-dot dot-minimize"></span>
                <span class="window-dot dot-expand"></span>
              </div>

              <!-- Browser URL / Address Bar -->
              <div class="browser-url-pill">
                <svg class="browser-lock-icon" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <span class="url-text">${tab.urlPath}</span>
                <span class="browser-secure-badge">Secure SSL</span>
              </div>

              <!-- Browser Right Action Icons -->
              <div class="browser-actions-group" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
                </svg>
              </div>
            </div>

            <!-- Screen Viewport with High-Res Screenshot -->
            <div class="browser-screen-viewport">
              <img src="${tab.image}" alt="${tab.title}" class="browser-screenshot-img" loading="lazy" />
              <!-- Glass Sheen Overlay -->
              <div class="browser-screen-glare" aria-hidden="true"></div>
              <!-- Zoom Cue Overlay -->
              <div class="browser-zoom-cue" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  <line x1="11" y1="8" x2="11" y2="14"></line>
                  <line x1="8" y1="11" x2="14" y2="11"></line>
                </svg>
                <span>Click to inspect full resolution</span>
              </div>
            </div>
          </div>

          <!-- Screen Metadata Details Card -->
          <div class="browser-screen-info-card">
            <div class="screen-info-top">
              <span class="screen-info-badge">${tab.badge}</span>
              <span class="screen-info-view-indicator">Active View: ${tab.label}</span>
            </div>
            <h4 class="screen-info-title">${tab.title}</h4>
            <p class="screen-info-desc">${tab.description}</p>
            ${tab.tags ? `
              <div class="screen-info-tags">
                ${tab.tags.map(t => `<span class="screen-info-tag">${t}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }

      projectModalContent.innerHTML = `
        <!-- Dynamic Island Header (Obsidian / Frosted Charcoal Glass) -->
        <div class="modal-dynamic-island-header">
          <div class="modal-dynamic-island">
            <h3 class="modal-island-title">${project.title}</h3>
            ${project.role ? `<span class="modal-island-role">${project.role}</span>` : ''}
          </div>
        </div>

        <!-- 2-Tab Switcher (Network & Service Monitoring vs Helpdesk Portal) -->
        <div class="modal-tab-switcher-wrapper">
          <div class="modal-tabs-segmented-control" role="tablist" aria-label="Desktop Views Switcher">
            ${project.tabs.map((tab) => `
              <button type="button" class="modal-tab-segment ${tab.id === activeDesktopTabId ? 'is-active' : ''}" data-desktop-tab="${tab.id}" role="tab" aria-selected="${tab.id === activeDesktopTabId}" id="tabBtnDesktop_${tab.id}">
                ${tab.id === 'monitoring' ? `
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                    <line x1="6" y1="6" x2="6.01" y2="6"></line>
                    <line x1="6" y1="18" x2="6.01" y2="18"></line>
                  </svg>
                ` : `
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                `}
                <span>${tab.label}</span>
              </button>
            `).join('')}
          </div>

          <div class="tab-context-banner" id="desktopTabBanner">
            <span id="desktopTabBannerText">${project.tabs[0].description}</span>
          </div>
        </div>

        <!-- Desktop Mockup Container -->
        <div class="desktop-mockup-stage" id="desktopMockupStage">
          ${renderDesktopMockupContent(activeDesktopTabId)}
        </div>

        <!-- Project Overview & Engineering Details -->
        <div class="modal-section-block">
          <h4 class="modal-subheading">About the Project</h4>
          <p class="modal-desc">${project.aboutText || project.description}</p>
        </div>

        <!-- Key Features & Architecture Highlights (Clean Bento Cards, No Checkmarks) -->
        ${project.features && project.features.length > 0 ? `
          <div class="modal-section-block">
            <h4 class="modal-subheading">Key Infrastructure & Highlights</h4>
            <div class="modal-highlights-grid">
              ${project.features.map(f => `
                <div class="modal-highlight-card">
                  <span class="modal-highlight-bullet" aria-hidden="true"></span>
                  <span class="modal-highlight-text">${f}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Technologies Used -->
        <div class="modal-section-block">
          <h4 class="modal-subheading">Technologies Used</h4>
          <div class="modal-tech-pills">
            ${project.technologies.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
        </div>

        <!-- Direct CTA Row -->
        <div class="modal-cta-row">
          ${project.liveUrl ? `
            <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="pill-action-btn pill-action-primary" id="modalVisitLiveBtn">
              <span>Visit Website ↗</span>
            </a>
          ` : ''}
          <button type="button" class="pill-action-btn" id="modalCloseActionBtn">Close Window</button>
        </div>
      `;

      // Attach Desktop Tab Switching & Lightbox Listeners
      const desktopTabs = projectModalContent.querySelectorAll('[data-desktop-tab]');
      const stageEl = document.getElementById('desktopMockupStage');
      const bannerTextEl = document.getElementById('desktopTabBannerText');

      function attachDesktopFrameZoom() {
        if (!stageEl) return;
        const frame = stageEl.querySelector('.browser-mockup-frame');
        if (frame) {
          frame.addEventListener('click', () => {
            const src = frame.getAttribute('data-src');
            const title = frame.getAttribute('data-title');
            const subtitle = frame.getAttribute('data-subtitle');
            openLightbox(src, `${title} — ${subtitle}`);
          });
          frame.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              frame.click();
            }
          });
        }
      }

      desktopTabs.forEach(tabBtn => {
        tabBtn.addEventListener('click', () => {
          const targetTabId = tabBtn.getAttribute('data-desktop-tab');
          if (targetTabId === activeDesktopTabId) return;
          activeDesktopTabId = targetTabId;

          desktopTabs.forEach(b => {
            const isActive = b.getAttribute('data-desktop-tab') === activeDesktopTabId;
            b.classList.toggle('is-active', isActive);
            b.setAttribute('aria-selected', isActive ? 'true' : 'false');
          });

          const tabData = project.tabs.find(t => t.id === activeDesktopTabId);
          if (bannerTextEl && tabData) {
            bannerTextEl.textContent = tabData.description;
          }

          if (stageEl) {
            stageEl.style.opacity = '0';
            stageEl.style.transform = 'translateY(8px)';
            setTimeout(() => {
              stageEl.innerHTML = renderDesktopMockupContent(activeDesktopTabId);
              attachDesktopFrameZoom();
              stageEl.style.opacity = '1';
              stageEl.style.transform = 'translateY(0)';
            }, 180);
          }
        });
      });

      attachDesktopFrameZoom();

    } else if ((project.hasXdrShowcase || project.hasAttendanceShowcase || project.hasK3Showcase) && project.tabs && project.tabs.length > 0) {
      // -----------------------------------------------------------------------
      // TABBED SCREENSHOTS SHOWCASE MODAL (K3-SECURE AI, LOW-OVERHEAD XDR, ETC.)
      // -----------------------------------------------------------------------
      let activeXdrTabId = project.tabs[0].id; // Default: first tab

      function renderXdrMockupContent(tabId) {
        const tab = project.tabs.find(t => t.id === tabId) || project.tabs[0];
        const totalTabsFormatted = project.tabs.length < 10 ? `0${project.tabs.length}` : `${project.tabs.length}`;
        return `
          <!-- Realistic Terminal/Dashboard Viewport Frame -->
          <div class="browser-mockup-frame xdr-browser-frame" data-src="${tab.image}" data-title="${tab.title}" data-subtitle="${tab.caption}" role="button" tabindex="0" aria-label="Inspect ${tab.title} full-resolution screenshot">
            <!-- Browser / Terminal Window Header Bar -->
            <div class="browser-header-bar">
              <div class="browser-window-controls" aria-hidden="true">
                <span class="window-dot dot-close"></span>
                <span class="window-dot dot-minimize"></span>
                <span class="window-dot dot-expand"></span>
              </div>
              <div class="browser-url-pill">
                <svg class="browser-lock-icon" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <span class="url-text">${tab.category ? `${tab.category} · ` : ''}${tab.subtitle}</span>
                <span class="browser-secure-badge">${tab.order} / ${totalTabsFormatted}</span>
              </div>
              <div class="browser-actions-group" aria-hidden="true">
                <span class="screen-order-pill">${tab.category || 'Verified'}</span>
              </div>
            </div>

            <!-- Screen Viewport with High-Res Screenshot -->
            <div class="browser-screen-viewport">
              <img src="${tab.image}" alt="${tab.title}" class="browser-screenshot-img" loading="lazy" />
              <div class="browser-screen-glare" aria-hidden="true"></div>
              <div class="browser-zoom-cue" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  <line x1="11" y1="8" x2="11" y2="14"></line>
                  <line x1="8" y1="11" x2="14" y2="11"></line>
                </svg>
                <span>${currentDict.modal_inspect || 'Click to inspect full resolution'}</span>
              </div>
            </div>
          </div>

          <!-- Screen Metadata Details Card with Exact Caption -->
          <div class="browser-screen-info-card xdr-screen-info-card">
            <div class="screen-info-top">
              <span class="screen-info-badge">${tab.category || 'Security Telemetry'}</span>
              <span class="screen-info-view-indicator">${tab.subtitle}</span>
            </div>
            <h4 class="screen-info-title">${tab.title}</h4>
            <p class="screen-info-desc">${tab.caption}</p>
            ${tab.tags ? `
              <div class="screen-info-tags">
                ${tab.tags.map(t => `<span class="screen-info-tag">${t}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }

      projectModalContent.innerHTML = `
        <!-- Dynamic Island Header (Obsidian / Frosted Charcoal Glass) -->
        <div class="modal-dynamic-island-header">
          <div class="modal-dynamic-island">
            <h3 class="modal-island-title">${project.title}</h3>
            ${project.role ? `<span class="modal-island-role">${project.role}</span>` : ''}
          </div>
        </div>

        <!-- Showcase Tabs Switcher (e.g. 01 - 03 or 01 - 04) -->
        <div class="modal-tab-switcher-wrapper xdr-tabs-wrapper">
          <div class="modal-tabs-segmented-control xdr-tabs-control" role="tablist" aria-label="Showcase Tabs">
            ${project.tabs.map(tab => {
        const displayLabel = (tab.shortLabel || tab.label || '').replace(/^\d+\s*[·—–-]\s*/, '').trim();
        return `
              <button type="button" class="modal-tab-segment xdr-tab-btn ${tab.id === activeXdrTabId ? 'is-active' : ''}" data-xdr-tab="${tab.id}" role="tab" aria-selected="${tab.id === activeXdrTabId}" id="tabBtnXdr_${tab.id}">
                <span class="xdr-tab-badge">${tab.order}</span>
                <span>${displayLabel}</span>
              </button>
            `;
      }).join('')}
          </div>

          <div class="tab-context-banner" id="xdrTabBanner">
            <span id="xdrTabBannerText">${project.tabs[0].caption}</span>
          </div>
        </div>

        <!-- Desktop Mockup Container -->
        <div class="desktop-mockup-stage xdr-mockup-stage" id="xdrMockupStage">
          ${renderXdrMockupContent(activeXdrTabId)}
        </div>

        <!-- About the Project -->
        <div class="modal-section-block">
          <h4 class="modal-subheading">${currentDict.modal_about || 'About the Project'}</h4>
          <p class="modal-desc">${project.aboutText || project.description}</p>
        </div>

        <!-- Key Engineering Highlights / Key Features / Key Technical Implementation -->
        ${project.highlights && project.highlights.length > 0 ? `
          <div class="modal-section-block">
            <h4 class="modal-subheading">${project.highlightsHeading || (currentDict.modal_highlights_k3 || (project.id === 'k3' ? 'Key Technical Implementation' : (project.id === 'attendance' ? 'Key Features' : 'Key Engineering Highlights')))}</h4>
            <div class="modal-highlights-grid xdr-highlights-grid">
              ${project.highlights.map(h => {
        const parts = h.split(': ');
        const titlePart = parts.length > 1 ? parts[0] + ':' : '';
        const descPart = parts.length > 1 ? parts.slice(1).join(': ') : h;
        return `
                  <div class="modal-highlight-card modal-highlight-detailed">
                    <span class="modal-highlight-bullet" aria-hidden="true"></span>
                    <div class="modal-highlight-body">
                      ${titlePart ? `<strong class="modal-highlight-heading">${titlePart}</strong> ` : ''}
                      <span class="modal-highlight-text">${descPart}</span>
                    </div>
                  </div>
                `;
      }).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Project Scope (if available) -->
        ${project.scope ? `
          <div class="modal-section-block">
            <h4 class="modal-subheading">${currentDict.modal_scope || (project.scopeHeading || 'Project Scope')}</h4>
            <p class="modal-desc">${project.scope}</p>
          </div>
        ` : ''}

        <!-- Technologies Used / Tech Stack -->
        <div class="modal-section-block">
          <h4 class="modal-subheading">${currentDict.modal_tech_stack || (project.id === 'k3' ? 'Tech Stack' : (project.id === 'attendance' ? 'Tech Stack' : 'Technologies Used'))}</h4>
          <div class="modal-tech-pills">
            ${project.technologies.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
        </div>

        <!-- Direct CTA Row -->
        <div class="modal-cta-row">
          <button type="button" class="pill-action-btn" id="modalCloseActionBtn">${currentDict.modal_close || 'Close Window'}</button>
        </div>
      `;

      // Attach XDR Tab Switching & Lightbox Listeners
      const xdrTabs = projectModalContent.querySelectorAll('[data-xdr-tab]');
      const xdrStageEl = document.getElementById('xdrMockupStage');
      const xdrBannerTextEl = document.getElementById('xdrTabBannerText');

      function attachXdrFrameZoom() {
        if (!xdrStageEl) return;
        const frame = xdrStageEl.querySelector('.browser-mockup-frame');
        if (frame) {
          frame.addEventListener('click', () => {
            const src = frame.getAttribute('data-src');
            const title = frame.getAttribute('data-title');
            const subtitle = frame.getAttribute('data-subtitle');
            openLightbox(src, `${title} — ${subtitle}`);
          });
          frame.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              frame.click();
            }
          });
        }
      }

      xdrTabs.forEach(tabBtn => {
        tabBtn.addEventListener('click', () => {
          const targetTabId = tabBtn.getAttribute('data-xdr-tab');
          if (targetTabId === activeXdrTabId) return;
          activeXdrTabId = targetTabId;

          xdrTabs.forEach(b => {
            const isActive = b.getAttribute('data-xdr-tab') === activeXdrTabId;
            b.classList.toggle('is-active', isActive);
            b.setAttribute('aria-selected', isActive ? 'true' : 'false');
          });

          const tabData = project.tabs.find(t => t.id === activeXdrTabId);
          if (xdrBannerTextEl && tabData) {
            xdrBannerTextEl.textContent = tabData.caption;
          }

          if (xdrStageEl) {
            xdrStageEl.style.opacity = '0';
            xdrStageEl.style.transform = 'translateY(8px)';
            setTimeout(() => {
              xdrStageEl.innerHTML = renderXdrMockupContent(activeXdrTabId);
              attachXdrFrameZoom();
              xdrStageEl.style.opacity = '1';
              xdrStageEl.style.transform = 'translateY(0)';
            }, 180);
          }
        });
      });

      attachXdrFrameZoom();

    } else {
      // -----------------------------------------------------------------------
      // STANDARD PROJECT MODAL (FOR SYSTEM MONITORING & ATTENDANCE)
      // -----------------------------------------------------------------------
      projectModalContent.innerHTML = `
        <div class="modal-dynamic-island-header">
          <div class="modal-dynamic-island">
            <h3 class="modal-island-title">${project.title}</h3>
            ${project.role ? `<span class="modal-island-role">${project.role}</span>` : ''}
          </div>
        </div>
        
        <!-- Screenshot / Gallery Container -->
        <div class="modal-gallery-wrapper">
          <div class="modal-gallery-header">
            <span class="gallery-label">Project Screenshot / Interface Preview</span>
            <span class="gallery-hint">Preview</span>
          </div>
          <div class="modal-main-image-frame">
            <img src="${project.coverImage}" alt="${project.title} Screenshot" class="modal-project-img" onerror="this.style.display='none'">
          </div>
          ${project.images && project.images.length > 0 ? `
            <div class="modal-image-caption">${project.images[0].caption}</div>
          ` : ''}
        </div>

        <!-- Project Overview -->
        <div class="modal-section-block">
          <h4 class="modal-subheading">About the Project</h4>
          <p class="modal-desc">${project.description}</p>
        </div>

        <!-- Key Features / Tasks Completed -->
        ${project.features && project.features.length > 0 ? `
          <div class="modal-section-block">
            <h4 class="modal-subheading">Key Highlights</h4>
            <div class="modal-highlights-grid">
              ${project.features.map(f => `
                <div class="modal-highlight-card">
                  <span class="modal-highlight-bullet" aria-hidden="true"></span>
                  <span class="modal-highlight-text">${f}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Technologies Used -->
        <div class="modal-section-block">
          <h4 class="modal-subheading">Technologies Used</h4>
          <div class="modal-tech-pills">
            ${project.technologies.map(t => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
        </div>

        <div class="modal-cta-row">
          ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener" class="pill-action-btn">GitHub Source ↗</a>` : ''}
          <button type="button" class="pill-action-btn" id="modalCloseActionBtn">Close Window</button>
        </div>
      `;
    }

    const modalCloseActionBtn = document.getElementById('modalCloseActionBtn');
    if (modalCloseActionBtn) {
      modalCloseActionBtn.addEventListener('click', closeProjectModal);
    }

    const targetBackdrop = document.getElementById('projectModalBackdrop') || (typeof projectModalBackdrop !== 'undefined' ? projectModalBackdrop : null);
    if (targetBackdrop) {
      targetBackdrop.style.display = 'flex';
      targetBackdrop.setAttribute('aria-hidden', 'false');
      targetBackdrop.classList.add('is-open');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    currentOpenProjectId = null;
    if (screenLightboxBackdrop && screenLightboxBackdrop.classList.contains('is-open')) {
      closeLightbox();
    }
    document.querySelectorAll('.project-detail-modal, #modal-brew-on').forEach(m => {
      m.style.display = 'none';
      m.setAttribute('aria-hidden', 'true');
      m.classList.remove('is-open');
    });
    const backdropToClose = document.getElementById('projectModalBackdrop') || (typeof projectModalBackdrop !== 'undefined' ? projectModalBackdrop : null);
    if (backdropToClose) {
      backdropToClose.classList.remove('is-open');
      backdropToClose.style.display = 'none';
      backdropToClose.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }
  window.closeAllModals = closeAllModals;
  window.openProjectModal = openProjectModal;

  function closeProjectModal() {
    closeAllModals();
  }

  // React to language switch: if modal is currently open, re-render it in the selected language
  window.addEventListener('portfolioLanguageChange', () => {
    if (projectModalBackdrop && projectModalBackdrop.classList.contains('is-open') && currentOpenProjectId) {
      openProjectModal(currentOpenProjectId);
    }
  });

  // Global ESC Key Listener (Closes Lightbox first, then Project Modal, then WhatsApp Modal)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (screenLightboxBackdrop && screenLightboxBackdrop.classList.contains('is-open')) {
        closeLightbox();
      } else if (projectModalBackdrop && projectModalBackdrop.classList.contains('is-open')) {
        closeProjectModal();
      }
    }
  });

  // 4. GLASS FOLDER CARDS INTERACTION (MATCHING SCREENSHOTS 1 & 2)
  const glassFolders = document.querySelectorAll('.gf-root');

  glassFolders.forEach(folder => {
    let raf = 0;
    let px = 0;
    let py = 0;

    const write = () => {
      raf = 0;
      folder.style.setProperty('--gf-px', px.toFixed(3));
      folder.style.setProperty('--gf-py', py.toFixed(3));
    };

    folder.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = folder.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 2 - 1;
      py = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(write);
    });

    folder.addEventListener('pointerleave', () => {
      px = 0;
      py = 0;
      if (!raf) raf = requestAnimationFrame(write);
    });

    const hitBtn = folder.querySelector('.gf-hit');
    const keyBtn = folder.querySelector('.gf-key');
    const sheets = folder.querySelectorAll('.gf-sheet');
    const pid = folder.getAttribute('data-project-id');

    function toggleFolder(e) {
      if (e) {
        if (e.target.closest('.gf-label') || e.target.closest('.gf-title') || e.target.closest('.gf-meta') || e.target.isContentEditable) {
          e.stopPropagation();
          return;
        }
        e.stopPropagation();
      }
      const isOpen = folder.getAttribute('data-open') === 'true';
      const nextState = !isOpen;
      folder.setAttribute('data-open', nextState.toString());
      folder.classList.toggle('is-open', nextState);
      if (hitBtn) hitBtn.setAttribute('aria-expanded', nextState.toString());
    }

    if (hitBtn) {
      hitBtn.addEventListener('click', toggleFolder);
    }
    if (keyBtn) {
      keyBtn.addEventListener('click', toggleFolder);
    }

    // Clicking any fanned file sheet opens the project modal
    sheets.forEach(sheet => {
      sheet.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pid) openProjectModal(pid);
      });
    });
  });

  // =========================================================================
  // SINGLETON MODAL GUARD (PROJECT-DETAILS-BTN & PROJECT-VIEW-CASE)
  // Ensures opening a modal closes all other open modals first (No Stacking)
  // =========================================================================
  document.querySelectorAll('.project-details-btn, .project-view-case').forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();

      const modalId = btn.getAttribute('data-modal');
      const card = btn.closest('.project-card');
      const pid = btn.getAttribute('data-project') || btn.getAttribute('data-project-id') || (card ? card.getAttribute('data-project-id') : null);

      // 1. Close all active modals first
      closeAllModals();

      // 2. Open strictly the selected modal
      const target = modalId ? document.getElementById(modalId) : (pid ? document.getElementById(`modal-${pid}`) : null);
      if (target) {
        target.style.display = 'flex';
        target.setAttribute('aria-hidden', 'false');
        target.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      } else if (pid) {
        openProjectModal(pid);
      }
    };
  });

  // Dedicated Close Handlers for #modal-brew-on
  const modalBrewOn = document.getElementById('modal-brew-on');
  if (modalBrewOn) {
    const closeTriggers = modalBrewOn.querySelectorAll('.modal-close-trigger, .modal-backdrop');
    closeTriggers.forEach(t => {
      t.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeAllModals();
      });
    });

    // Segmented Tab Navigation for #modal-brew-on (01 Interactive Preview, 02 Motion Architecture, 03 Client Value)
    const tabButtons = modalBrewOn.querySelectorAll('.modal-tab-btn');
    const subtitleStrip = modalBrewOn.querySelector('.modal-subtitle-strip');
    const barTitle = modalBrewOn.querySelector('.mockup-bar-title');
    const barStatus = modalBrewOn.querySelector('.mockup-bar-status');
    const bottomHeading = modalBrewOn.querySelector('.bottom-heading');
    const bottomBody = modalBrewOn.querySelector('.bottom-body-text');

    const tabConfig = {
      'tab-preview': {
        subtitle: 'Interactive cafe landing page featuring curtain reveal scroll physics, editorial typography, and kinetic micro-interactions.',
        barTitle: '● Live Simulation • brew-on.vercel.app',
        status: 'Online',
        heading: 'EXHIBITING MODERN WEB DEVELOPMENT & KINETIC MOTION PHYSICS',
        body: 'Brew-On was engineered as a conceptual interactive landing page simulation for a modern cafe, created as a personal showcase to demonstrate bespoke design capability, smooth scroll animations, and to attract potential clients interested in custom web development.'
      },
      'tab-motion': {
        subtitle: 'Curtain-reveal layering and GPU-accelerated scroll choreography engineered with Framer Motion and Next.js.',
        barTitle: '● Motion Specs • Framer Motion Engine',
        status: '60 FPS',
        heading: 'BESPOKE CURTAIN REVEAL & TACTILE INTERACTION DESIGN',
        body: 'Utilizing fluid spring physics, scroll-driven z-index depth layering, and botanical SVG path reveals to create an organic, luxurious sensory journey that elevates hospitality branding.'
      },
      'tab-client': {
        subtitle: 'High-conversion digital identity tailored to capture and persuade premium commercial clients.',
        barTitle: '● Client Pitch • High-Impact Showcase',
        status: 'Client Ready',
        heading: 'PROVING HIGH-IMPACT WEB EXECUTION FOR COMMERCIAL BRANDS',
        body: 'Designed as an undeniable proof of craft, illustrating how tailored motion design and custom engineering outperform generic templates to drive client trust, prestige, and commercial conversions.'
      }
    };

    tabButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const tabKey = btn.getAttribute('data-tab');
        const config = tabConfig[tabKey] || tabConfig['tab-preview'];

        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (subtitleStrip) subtitleStrip.textContent = config.subtitle;
        if (barTitle) barTitle.textContent = config.barTitle;
        if (barStatus) barStatus.textContent = config.status;
        if (bottomHeading) bottomHeading.textContent = config.heading;
        if (bottomBody) bottomBody.textContent = config.body;
      });
    });
  }

  // Live Demo Buttons should open external link without opening modal
  const liveDemoButtons = document.querySelectorAll('.project-live-btn');
  liveDemoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });

  if (projectModalClose) {
    projectModalClose.addEventListener('click', closeProjectModal);
  }

  if (projectModalBackdrop) {
    projectModalBackdrop.addEventListener('click', (e) => {
      if (e.target === projectModalBackdrop) {
        closeProjectModal();
      }
    });
  }

  // 5. Newsletter Toast Feedback
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      if (input && input.value) {
        const btn = newsletterForm.querySelector('button');
        const origText = btn.textContent;
        btn.textContent = 'Subscribed! ✓';
        btn.style.backgroundColor = '#27c93f';
        btn.style.color = '#fff';
        input.value = '';
        setTimeout(() => {
          btn.textContent = origText;
          btn.style.backgroundColor = '';
          btn.style.color = '';
        }, 3000);
      }
    });
  }

  // =========================================================================
  // 6. INTERACTIVE ARC DIAL SLIDER (SKILLS & CAPABILITIES SHOWCASE)
  // =========================================================================
  const skillsShowcase = document.getElementById('skillsArcShowcase');
  if (skillsShowcase) {
    const SKILLS_DATA = [
      {
        num: "01",
        shortLabel: "Modern Web",
        title: "Modern Web Development",
        description: "Building fast, responsive, and accessible web applications using modern frontend frameworks, semantic markup, and clean component architecture.",
        badges: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "HTML5",
          "CSS3"
        ],
        iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>`,
        telemetryTitle: "Key Frontend Focus",
        focusDiscs: [
          {
            title: "Responsive UI",
            desc: "Adaptive layouts and fluid interactions across desktop and mobile viewports."
          },
          {
            title: "Component Architecture",
            desc: "Reusable, type-safe UI components with maintainable state management."
          },
          {
            title: "Web Performance",
            desc: "Fast loading times, clean asset optimization, and smooth animations."
          }
        ]
      },
      {
        num: "02",
        shortLabel: "Backend & SE",
        title: "Backend & Software Engineering",
        description: "Designing reliable server-side logic, RESTful APIs, and relational databases with clean architecture and maintainable codebases.",
        badges: [
          "Node.js",
          "REST API",
          "PostgreSQL",
          "MySQL",
          "Prisma",
          "Clean Code"
        ],
        iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
          <line x1="6" y1="6" x2="6.01" y2="6"></line>
          <line x1="6" y1="18" x2="6.01" y2="18"></line>
        </svg>`,
        telemetryTitle: "Key Engineering Focus",
        focusDiscs: [
          {
            title: "API Design",
            desc: "Structured, secure REST endpoints with clear validation and error handling."
          },
          {
            title: "Database Modeling",
            desc: "Normalized relational schemas, efficient queries, and reliable data integrity."
          },
          {
            title: "Auth & Security",
            desc: "Role-based access control, input sanitization, and safe session flows."
          },
          {
            title: "Maintainable Code",
            desc: "Modular software architecture built for readability and long-term scaling."
          }
        ]
      },
      {
        num: "03",
        shortLabel: "Info Systems",
        title: "Information Systems & UI/UX",
        description: "Bridging business needs and technical execution through system analysis, workflow modeling, and user-centered interface design.",
        badges: [
          "System Analysis",
          "ERD & UML",
          "Figma",
          "Wireframing",
          "SQL"
        ],
        iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
          <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
          <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
          <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
        </svg>`,
        telemetryTitle: "Key Systems Focus",
        focusDiscs: [
          {
            title: "Requirement Analysis",
            desc: "Translating organizational problems into clear functional specifications."
          },
          {
            title: "Process Modeling",
            desc: "Structuring data flows, ERDs, and UML diagrams before implementation."
          },
          {
            title: "Interface Prototyping",
            desc: "Designing intuitive user journeys and interactive prototypes in Figma."
          }
        ]
      },
      {
        num: "04",
        shortLabel: "Cloud & AI",
        title: "DevOps, Cloud & AI Workflows",
        description: "Shipping software reliably with modern version control, cloud deployment platforms, containerization, and AI-assisted engineering workflows.",
        badges: [
          "Git & GitHub",
          "Vercel",
          "Docker",
          "CI/CD",
          "Linux",
          "AI Workflows"
        ],
        iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>`,
        telemetryTitle: "Key Workflow Focus",
        focusDiscs: [
          {
            title: "Version Control",
            desc: "Clean branching strategies, pull requests, and collaborative Git workflows."
          },
          {
            title: "Cloud Deployment",
            desc: "Automated builds, preview environments, and production hosting on Vercel."
          },
          {
            title: "AI-Assisted Dev",
            desc: "Leveraging modern AI tools for faster debugging, testing, and iteration."
          }
        ]
      }
    ];
    window.SKILLS_DATA = SKILLS_DATA;

    let currentSkillIndex = 0;
    let isSkillTransitioning = false;

    const nodeButtons = skillsShowcase.querySelectorAll('.arc-node-btn');
    const dynamicPanel = document.getElementById('skillsContentPanel');
    const iconEl = document.getElementById('skillIconWrap');
    const titleEl = document.getElementById('skillTitle');
    const descEl = document.getElementById('skillDesc');
    const badgesGridEl = document.getElementById('skillBadgesGrid');
    const telemetryTitleEl = document.getElementById('skillTelemetryTitle');
    const discsContainerEl = document.getElementById('skillsDiscsContainer');
    const currentIdxTextEl = document.getElementById('arcCurrentIdxText');
    const prevBtn = document.getElementById('arcNavPrev');
    const nextBtn = document.getElementById('arcNavNext');

    function updateSkillDisplay(targetIndex) {
      if (targetIndex < 0) targetIndex = SKILLS_DATA.length - 1;
      if (targetIndex >= SKILLS_DATA.length) targetIndex = 0;

      currentSkillIndex = targetIndex;
      const data = SKILLS_DATA[currentSkillIndex];

      // Localized translations lookup
      const lang = (window.PortfolioI18n && window.PortfolioI18n.getLanguage) ? window.PortfolioI18n.getLanguage() : 'en';
      const allDicts = (window.PortfolioI18n && window.PortfolioI18n.getTranslations) ? window.PortfolioI18n.getTranslations() : {};
      const dict = allDicts[lang] || {};
      const skillNum = currentSkillIndex + 1;

      const title = dict[`skill_${skillNum}_title`] || data.title;
      const desc = dict[`skill_${skillNum}_desc`] || data.description;
      const telemetryTitle = dict[`skill_${skillNum}_focus_label`] || data.telemetryTitle;
      const badges = dict[`skill_${skillNum}_badges`] || data.badges;
      const focusDiscs = data.focusDiscs ? data.focusDiscs.map((disc, idx) => ({
        title: dict[`skill_${skillNum}_disc_${idx}_title`] || disc.title,
        desc: dict[`skill_${skillNum}_disc_${idx}_desc`] || disc.desc
      })) : [];

      // Update Showcase data-active-index attribute to trigger CSS radial positioning
      skillsShowcase.setAttribute('data-active-index', currentSkillIndex.toString());

      // Update node buttons state & aria-selected
      nodeButtons.forEach((btn, idx) => {
        const isActive = idx === currentSkillIndex;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      // Update bottom navigation index indicator
      if (currentIdxTextEl) {
        currentIdxTextEl.textContent = data.num;
      }

      // Smooth panel content transition (fade-up / slide)
      if (dynamicPanel) {
        dynamicPanel.setAttribute('aria-labelledby', `arcTab${currentSkillIndex}`);
        dynamicPanel.classList.add('is-transitioning');
        isSkillTransitioning = true;

        setTimeout(() => {
          if (iconEl) iconEl.innerHTML = data.iconSvg;
          if (titleEl) titleEl.innerHTML = title;
          if (descEl) descEl.textContent = desc;
          if (telemetryTitleEl) telemetryTitleEl.textContent = telemetryTitle;

          if (badgesGridEl) {
            badgesGridEl.innerHTML = badges
              .map(b => `<span class="dynamic-skill-badge">${b}</span>`)
              .join('');
          }

          if (discsContainerEl && focusDiscs.length > 0) {
            discsContainerEl.innerHTML = focusDiscs.map((disc, idx) => {
              const isFirst = idx === 0 ? 'is-first' : '';
              return `
                <div class="circular-disc disc-burgundy-glass ${isFirst}" data-disc-index="${idx}" style="--disc-index: ${idx}; z-index: ${10 + idx};">
                  <div class="disc-inner-content">
                    <span class="disc-title">${disc.title}</span>
                    <p class="disc-desc">${disc.desc}</p>
                  </div>
                </div>
              `;
            }).join('');
          }

          dynamicPanel.classList.remove('is-transitioning');
          isSkillTransitioning = false;
        }, 180);
      }
    }

    // React immediately to language switches
    window.addEventListener('portfolioLanguageChange', () => {
      updateSkillDisplay(currentSkillIndex);
    });

    // Node buttons click handler
    nodeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        if (!isNaN(idx)) {
          updateSkillDisplay(idx);
        }
      });

      // Keyboard arrow navigation between nodes
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          updateSkillDisplay(currentSkillIndex - 1);
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          updateSkillDisplay(currentSkillIndex + 1);
        }
      });
    });

    // Arrow buttons click handler
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        updateSkillDisplay(currentSkillIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        updateSkillDisplay(currentSkillIndex + 1);
      });
    }

    // Initialize with first skill
    updateSkillDisplay(0);
  }
}

// Ready state check supporting both static HTML & Next.js client mounting
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initMainPortfolio();
    if (typeof initPortfolioGSAP === 'function') {
      initPortfolioGSAP();
    } else {
      if (typeof initCardFlipScrub === 'function') initCardFlipScrub();
      if (typeof initPhilosophyScrub === 'function') initPhilosophyScrub();
    }
  });
} else {
  initMainPortfolio();
  if (typeof initPortfolioGSAP === 'function') {
    initPortfolioGSAP();
  } else {
    if (typeof initCardFlipScrub === 'function') initCardFlipScrub();
    if (typeof initPhilosophyScrub === 'function') initPhilosophyScrub();
  }
}

window.addEventListener('load', () => {
  if (window.ScrollTrigger) {
    ScrollTrigger.refresh();
  }
});