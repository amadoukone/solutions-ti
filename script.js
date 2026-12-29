/* ==========================================================================
   Solutions TI — Services TI & Modernisation Numérique
   Scripts interactifs (sans dépendance externe)
   ========================================================================== */

(() => {
  'use strict';

  /* Personnalisation centralisée (à mettre à jour avec le nom définitif) */
  const COMPANY_NAME = 'Solutions TI';
  const CONTACT_EMAIL = 'contact@votre-entreprise.com';
  const WHATSAPP_NUMBER = '15147308198';

  /* ------------------------------------------------------------------------
     1. Menu mobile
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobile-menu');

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'
    );
    mobileDrawer.hidden = !isOpen;
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     2. Filtrage des compétences
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const skillCards = Array.from(document.querySelectorAll('.skill-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      skillCards.forEach((card) => {
        const matches = target === 'all' || card.dataset.category === target;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. Simulateur d'orientation (multi-besoins)
     ------------------------------------------------------------------------ */
  const orgButtons = Array.from(document.querySelectorAll('#sim-org .seg-btn'));
  const needButtons = Array.from(document.querySelectorAll('#sim-needs .need-btn'));
  const postsSlider = document.getElementById('sim-posts');
  const postsBadge = document.getElementById('sim-posts-value');
  const simPlanName = document.getElementById('sim-plan-name');
  const simPlanReason = document.getElementById('sim-plan-reason');
  const simMetaTag = document.getElementById('sim-meta-tag');
  const simApplyBtn = document.getElementById('sim-apply-btn');

  let selectedOrg = 'PME';
  let recommendedPlanValue = 'Audit de modernisation';

  const getSelectedNeeds = () =>
    needButtons
      .filter((btn) => btn.classList.contains('is-active'))
      .map((btn) => ({
        key: btn.dataset.need || '',
        label: btn.dataset.label || ''
      }));

  const getArticle = (org) => {
    if (org === 'Clinique / Cabinet') return 'une clinique ou un cabinet';
    if (org === 'ONG / Association') return 'une ONG ou association';
    if (org === 'École / Institution') return 'une école ou institution';
    return 'une PME';
  };

  const computeRecommendation = () => {
    const posts = Number(postsSlider ? postsSlider.value : 20);
    const labelPosts = posts >= 100 ? '100+ postes' : `${posts} postes`;
    const activeNeeds = getSelectedNeeds();
    const keys = new Set(activeNeeds.map((n) => n.key));
    const needsSummary = activeNeeds.map((n) => n.label).join(', ');

    if (postsBadge) postsBadge.textContent = labelPosts;

    let displayTitle = 'Audit & Modernisation';
    let reason = '';
    let meta = 'Forfait projet sur devis · Sans engagement initial';

    if (activeNeeds.length === 0) {
      recommendedPlanValue = 'Audit de modernisation';
      displayTitle = 'Audit & Modernisation';
      reason = `Pour ${getArticle(selectedOrg)} de ${labelPosts} souhaitant clarifier ses priorités, un audit initial permet de cibler vos besoins concrets et de bâtir une feuille de route réaliste.`;
      meta = 'Audit initial · Feuille de route priorisée';
    } else if (
      keys.has('support') &&
      (keys.has('dev') || keys.has('audit') || (keys.has('cloud') && posts >= 25) || posts >= 40)
    ) {
      recommendedPlanValue = 'Partenaire TI Intégral';
      displayTitle = 'Partenaire TI Intégral';
      reason = `Pour ${getArticle(selectedOrg)} de ${labelPosts} cumulant ${needsSummary}, la formule Partenaire TI Intégral regroupe infogérance, support, interventions sur site et évolutions numériques continues.`;
      meta = 'Mensuel + évolutions & bilan trimestriel · Sur devis';
    } else if (keys.has('support')) {
      recommendedPlanValue = 'Infogérance & Support';
      displayTitle = 'Infogérance & Support';
      reason = `Pour ${getArticle(selectedOrg)} de ${labelPosts} centrée sur ${needsSummary}, le forfait mensuel Infogérance & Support assure la billetterie, la supervision du parc, Microsoft 365, la MFA et les sauvegardes cloud.`;
      meta = 'Forfait mensuel selon postes · Recommandé';
    } else if (keys.size === 1 && keys.has('dev')) {
      recommendedPlanValue = 'Développement logiciel & site web';
      displayTitle = 'Développement Web & Logiciel';
      reason = `Pour ${getArticle(selectedOrg)} souhaitant réaliser un projet de type logiciel métier ou site web, nous cadrons votre besoin fonctionnel et livrons une solution moderne, évolutive et sécurisée.`;
      meta = 'Forfait projet sur cahier des charges';
    } else if (keys.size === 1 && keys.has('cloud')) {
      recommendedPlanValue = 'Virage numérique, Cloud & Microsoft';
      displayTitle = 'Virage Microsoft & Cloud';
      reason = `Pour ${getArticle(selectedOrg)} de ${labelPosts} visant un virage Microsoft 365 et des sauvegardes cloud fiables, nous planifions une migration sans coupure, avec sécurisation Entra ID et MFA.`;
      meta = 'Migration clé en main sur devis';
    } else {
      recommendedPlanValue = 'Audit de modernisation';
      displayTitle = 'Audit & Modernisation';
      reason = `Pour ${getArticle(selectedOrg)} de ${labelPosts} combinant ${needsSummary}, l'approche Audit & Modernisation structure les priorités et coordonne vos chantiers cloud ou applicatifs.`;
      meta = 'Forfait projet sur devis · Feuille de route incluse';
    }

    if (simPlanName) simPlanName.textContent = displayTitle;
    if (simPlanReason) simPlanReason.textContent = reason;
    if (simMetaTag) simMetaTag.textContent = meta;
  };

  orgButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedOrg = btn.dataset.org || 'PME';
      orgButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      computeRecommendation();
    });
  });

  needButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextState = !btn.classList.contains('is-active');
      btn.classList.toggle('is-active', nextState);
      btn.setAttribute('aria-pressed', String(nextState));
      computeRecommendation();
    });
  });

  if (postsSlider) postsSlider.addEventListener('input', computeRecommendation);
  computeRecommendation();

  /* ------------------------------------------------------------------------
     4. Synchronisation services / formules & formulaire de contact
     ------------------------------------------------------------------------ */
  const form = document.getElementById('audit-form');
  const fName = document.getElementById('f-name');
  const fCompany = document.getElementById('f-company');
  const fOrgType = document.getElementById('f-org-type');
  const fPosts = document.getElementById('f-posts');
  const fPlan = document.getElementById('f-plan');
  const fMessage = document.getElementById('f-message');
  const btnWhatsapp = document.getElementById('btn-whatsapp');
  const btnEmail = document.getElementById('btn-email');
  const btnCopy = document.getElementById('btn-copy');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  };

  const buildSummary = () => {
    const name = (fName?.value || '').trim();
    const company = (fCompany?.value || '').trim();
    const orgType = fOrgType?.value || 'PME';
    const posts = (fPosts?.value || '').trim();
    const plan = fPlan?.value || 'Audit de modernisation';
    const note = (fMessage?.value || '').trim();

    const lines = [
      "Bonjour l'équipe,",
      '',
      `Je souhaite échanger avec ${COMPANY_NAME} au sujet de : ${plan}.`,
      ''
    ];
    if (name) lines.push(`• Contact : ${name}`);
    if (company) lines.push(`• Organisation : ${company}`);
    lines.push(`• Type d'organisation : ${orgType}`);
    if (posts) lines.push(`• Nombre de postes estimé : ${posts}`);
    if (note) {
      lines.push('');
      lines.push(`Contexte / priorités : ${note}`);
    }
    lines.push('');
    lines.push("Merci d'avance pour votre retour.");

    return {
      subject: `Demande ${COMPANY_NAME} — ${plan}${company ? ` (${company})` : ''}`,
      body: lines.join('\n')
    };
  };

  const refreshContactLinks = () => {
    const { subject, body } = buildSummary();
    if (btnWhatsapp) {
      btnWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
    }
    if (btnEmail) {
      btnEmail.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  if (form) {
    form.addEventListener('input', refreshContactLinks);
    form.addEventListener('change', refreshContactLinks);
    form.addEventListener('submit', (e) => e.preventDefault());
  }

  refreshContactLinks();

  if (btnCopy) {
    btnCopy.addEventListener('click', async () => {
      const { body } = buildSummary();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(body);
        } else {
          const area = document.createElement('textarea');
          area.value = body;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.left = '-9999px';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
        showToast('Récapitulatif copié dans le presse-papiers.');
      } catch {
        showToast('Impossible de copier automatiquement. Utilisez WhatsApp ou courriel.');
      }
    });
  }

  const scrollToFormWithPlan = (planValue, options = {}) => {
    if (fPlan) fPlan.value = planValue;
    if (options.orgType && fOrgType) fOrgType.value = options.orgType;
    if (options.posts && fPosts) fPosts.value = String(options.posts);
    if (options.note && fMessage && !fMessage.value.trim()) {
      fMessage.value = options.note;
    }
    refreshContactLinks();

    const target = document.getElementById('audit');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast(`Option « ${planValue} » sélectionnée dans le formulaire.`);
  };

  document.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.selectPlan || 'Audit de modernisation';
      scrollToFormWithPlan(plan);
    });
  });

  if (simApplyBtn) {
    simApplyBtn.addEventListener('click', () => {
      const posts = Number(postsSlider ? postsSlider.value : 20);
      const activeLabels = getSelectedNeeds().map((n) => n.label);
      const note = activeLabels.length
        ? `Besoins identifiés : ${activeLabels.join(', ')}.`
        : '';
      scrollToFormWithPlan(recommendedPlanValue, {
        orgType: selectedOrg,
        posts,
        note
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Lien actif dans la navigation au défilement + animations reveal
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));

    const revealElements = Array.from(document.querySelectorAll('.reveal'));
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }
})();
