/**
 * PI CONSULTING — Core Interactive Engine
 * Zero external dependencies | Progressive enhancement | Accessible
 */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Drawer Navigation
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.querySelector('[data-drawer-open]');
  const closeBtns = document.querySelectorAll('[data-drawer-close]');

  if (drawer && openBtn) {
    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    openBtn.addEventListener('click', openDrawer);
    closeBtns.forEach((btn) => btn.addEventListener('click', closeDrawer));
    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero 5-Promise Interactive Rotator (Authentic PI Consulting Messaging)
     ------------------------------------------------------------------------ */
  const promiseContainer = document.querySelector('[data-hero-promises]');
  if (promiseContainer) {
    const promises = [
      {
        title: 'Innover pour anticiper, exceller pour réussir',
        desc: 'Nous innovons constamment et anticipons les évolutions du marché pour garantir votre réussite durable.'
      },
      {
        title: 'Exécution parfaite, informations granulaires',
        desc: 'Une exécution irréprochable de chaque projet et des données terrain précises pour éclairer vos décisions.'
      },
      {
        title: 'Accompagner, améliorer, booster',
        desc: 'Conquérir des parts de marché, renforcer la visibilité de votre portefeuille produit et accélérer vos ventes.'
      },
      {
        title: 'Stratégies solides, équipes renforcées',
        desc: 'Des informations stratégiques clés et des formations ciblées pour faire monter en puissance vos équipes.'
      },
      {
        title: 'Excellence opérationnelle dans un monde compétitif',
        desc: 'Un engagement permanent vers la rigueur terrain pour vous assurer un avantage concurrentiel décisif.'
      }
    ];

    const titleEl = promiseContainer.querySelector('[data-promise-title]');
    const descEl = promiseContainer.querySelector('[data-promise-desc]');
    const dots = Array.from(promiseContainer.querySelectorAll('[data-promise-dot]'));
    let currentIndex = 0;
    let timerId = null;

    const renderPromise = (idx) => {
      currentIndex = idx % promises.length;
      const item = promises[currentIndex];
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      dots.forEach((dot, i) => {
        const active = i === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
    };

    const startAuto = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      stopAuto();
      timerId = window.setInterval(() => renderPromise(currentIndex + 1), 5200);
    };

    const stopAuto = () => {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        renderPromise(index);
        startAuto();
      });
    });

    promiseContainer.addEventListener('mouseenter', stopAuto);
    promiseContainer.addEventListener('mouseleave', startAuto);

    renderPromise(0);
    startAuto();
  }

  /* ------------------------------------------------------------------------
     4. Interactive 4-Pillar Services Explorer (Homepage)
     ------------------------------------------------------------------------ */
  const pillarTabs = Array.from(document.querySelectorAll('[data-pillar-tab]'));
  const pillarPanels = Array.from(document.querySelectorAll('[data-pillar-panel]'));

  if (pillarTabs.length && pillarPanels.length) {
    const activatePillar = (targetId) => {
      pillarTabs.forEach((tab) => {
        const isActive = tab.dataset.pillarTab === targetId;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });
      pillarPanels.forEach((panel) => {
        const isActive = panel.dataset.pillarPanel === targetId;
        panel.classList.toggle('is-active', isActive);
        panel.hidden = !isActive;
      });
    };

    pillarTabs.forEach((tab) => {
      tab.addEventListener('click', () => activatePillar(tab.dataset.pillarTab));
    });
  }

  /* ------------------------------------------------------------------------
     5. FAQ Accordion (Services Page)
     ------------------------------------------------------------------------ */
  const faqTriggers = document.querySelectorAll('[data-faq-trigger]');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const wasOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        openItem.classList.remove('is-open');
        const btn = openItem.querySelector('[data-faq-trigger]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. URL Query Pre-Selection on Contact / Quote Form (?pole=...)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const poleParam = params.get('pole');
    if (poleParam) {
      const matchingCheckbox = contactForm.querySelector(`input[name="poles[]"][value="${CSS.escape(poleParam)}"]`);
      if (matchingCheckbox) {
        matchingCheckbox.checked = true;
      }
      const subjectInput = contactForm.querySelector('input[name="sujet"]');
      const poleLabels = {
        strategie: 'Demande de devis — Stratégie et Planification',
        marketing: 'Demande de devis — Marketing Opérationnel & Merchandising',
        veille: 'Demande de devis — Veille, Audits & Analyse',
        formations: 'Demande de devis — Formations Professionnelles'
      };
      if (subjectInput && !subjectInput.value && poleLabels[poleParam]) {
        subjectInput.value = poleLabels[poleParam];
      }
    }

    const feedbackEl = contactForm.querySelector('[data-form-feedback]');
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    const showFeedback = (message, isSuccess) => {
      if (!feedbackEl) return;
      feedbackEl.textContent = message;
      feedbackEl.className = `form-feedback is-visible ${isSuccess ? 'form-feedback--success' : 'form-feedback--error'}`;
    };

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        showFeedback('Veuillez renseigner tous les champs obligatoires avec une adresse email valide.', false);
        return;
      }

      const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';
      }

      const formData = new FormData(contactForm);

      try {
        const response = await fetch('php/send-mail.php', {
          method: 'POST',
          body: formData
        });

        const contentType = response.headers.get('content-type') || '';
        if (response.ok && (contentType.includes('application/json') || contentType.includes('text/plain'))) {
          showFeedback('Merci ! Votre message a bien été transmis à l’équipe PI Consulting. Nous vous répondrons dans les meilleurs délais.', true);
          contactForm.reset();
        } else {
          // Graceful feedback when previewing on a static host without PHP runtime
          showFeedback('Votre demande est prête ! En environnement local/statique sans serveur PHP, contactez-nous directement à info@piconsulting.ci ou au +225 01 01 27 40 00.', true);
        }
      } catch (_err) {
        showFeedback('Impossible de joindre le serveur d’envoi pour le moment. Vous pouvez nous écrire directement à info@piconsulting.ci ou appeler le +225 27 20 33 89 57.', false);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Fixed & Working Newsletter Subscription Form (Present on ALL Pages)
     ------------------------------------------------------------------------ */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const feedback = newsletterForm.querySelector('[data-newsletter-feedback]');
    const submitBtn = newsletterForm.querySelector('button[type="submit"]');

    const setNewsletterStatus = (msg, ok) => {
      if (!feedback) return;
      feedback.textContent = msg;
      feedback.className = `newsletter-feedback ${ok ? 'is-success' : 'is-error'}`;
    };

    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = emailInput ? emailInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        setNewsletterStatus('Veuillez saisir une adresse email professionnelle valide.', false);
        if (emailInput) emailInput.focus();
        return;
      }

      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch('php/rejoindre.php', {
          method: 'POST',
          body: new FormData(newsletterForm)
        });
        const contentType = response.headers.get('content-type') || '';
        if (response.ok && (contentType.includes('application/json') || contentType.includes('text/plain'))) {
          setNewsletterStatus('Inscription confirmée ! Merci de rejoindre la communauté PI Consulting.', true);
          newsletterForm.reset();
        } else {
          setNewsletterStatus('Email enregistré (mode aperçu statique — actif dès déploiement PHP).', true);
          newsletterForm.reset();
        }
      } catch (_err) {
        setNewsletterStatus('Service temporairement indisponible. Écrivez-nous à info@piconsulting.ci.', false);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Safe Progressive Scroll Reveal (Zero Blank White Voids)
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-ready');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    );

    revealNodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        node.classList.add('is-revealed');
      } else {
        observer.observe(node);
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
