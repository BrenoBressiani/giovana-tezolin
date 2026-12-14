(() => {
  'use strict';

  const CAMPAIGN_URL = 'https://brenobressiani.github.io/giovana-tezolin3/';

  const STORIES = [
    {
      tag: 'Quem sou',
      headline: 'Presença próxima de quem constrói a Marília Nutri todo dia.',
      text: 'Vivo a rotina da Marília Nutri aqui em Ji-Paraná e acredito que o cuidado com quem trabalha ao nosso lado começa na escuta verdadeira. Coloco meu nome à disposição para representar os colegas com diálogo aberto, seriedade e atitude prática.',
      points: [
        'Compromisso com todos os colegas e turnos',
        'Postura acessível para ouvir sugestões e alertas'
      ]
    },
    {
      tag: 'Por que CIPA?',
      headline: 'Segurança de verdade vai muito além de papel e cartaz.',
      text: 'A CIPA funciona quando existe ponte direta entre o dia a dia das equipes e as decisões preventivas. Quero somar com olhar atento para identificar riscos antes que virem acidentes e acompanhar cada demanda até virar solução.',
      points: [
        'Olhar preventivo antes de qualquer ocorrência',
        'Comunicação direta e transparente com o time'
      ]
    },
    {
      tag: 'Meu foco',
      headline: 'Escuta ativa, ergonomia, sinalização e retorno real.',
      text: 'Meu foco é atuar no básico bem feito todos os dias: ouvir cada colega sem julgamento, cuidar das condições ergonômicas e da sinalização preventiva e garantir retorno claro sobre cada encaminhamento feito.',
      points: [
        'Acompanhamento constante de melhorias simples e urgentes',
        'Retorno transparente do que foi encaminhado e resolvido'
      ]
    },
    {
      tag: 'Nossa cultura',
      headline: '“Erro a gente corrige, silêncio a gente não aceita.”',
      text: 'Os valores da Marília Nutri — Respeito às Pessoas, Integridade, Melhoria Contínua, Atitude de Dono, Lealdade, Inovação e Aprendizagem — mostram que cuidar da empresa como cuidamos da nossa família começa protegendo vidas e relações saudáveis.',
      points: [
        'CIPA+A unindo segurança física e combate ao assédio',
        'Respeito mútuo para falar, prevenir e melhorar juntos'
      ]
    }
  ];

  /* ---------------------------------------------------------
     Toast helper
     --------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  /* ---------------------------------------------------------
     Copy text helper (Clipboard API + safe fallback)
     --------------------------------------------------------- */
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return true;
      }
    } catch (_err) {
      // fallback below
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_err) {
      copied = false;
    }
    document.body.removeChild(textarea);

    if (copied) {
      showToast(successMsg);
    } else {
      showToast('Selecione e copie o texto exibido.');
    }
    return copied;
  }

  /* ---------------------------------------------------------
     1. Sticky Quick-Nav active state (IntersectionObserver)
     --------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.quick-nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('data-nav-target');
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-nav-target') === id;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  const syncActiveNavFromScroll = () => {
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 48) {
      setActiveNav('apoiar');
      return;
    }

    const anchorY = 140;
    let activeId = observedSections[0] ? observedSections[0].id : null;
    for (const section of observedSections) {
      if (section.getBoundingClientRect().top <= anchorY) {
        activeId = section.id;
      }
    }
    if (activeId) {
      setActiveNav(activeId);
    }
  };

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          syncActiveNavFromScroll();
        }
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: 0
      }
    );

    observedSections.forEach((section) => observer.observe(section));

    let navTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (navTicking) return;
        navTicking = true;
        window.requestAnimationFrame(() => {
          syncActiveNavFromScroll();
          navTicking = false;
        });
      },
      { passive: true }
    );
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('data-nav-target');
      if (targetId) setActiveNav(targetId);
    });
  });

  /* ---------------------------------------------------------
     1b. Mobile Bottom Dock: reveal only after scrolling past hero
     --------------------------------------------------------- */
  const heroEl = document.querySelector('.hero');
  const mobileDockEl = document.querySelector('.mobile-dock');

  if (heroEl && mobileDockEl) {
    const syncDockVisibility = (visible) => {
      mobileDockEl.classList.toggle('is-visible', visible);
      mobileDockEl.setAttribute('aria-hidden', visible ? 'false' : 'true');
    };

    syncDockVisibility(false);

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            syncDockVisibility(!entry.isIntersecting && window.scrollY > 80);
          });
        },
        { threshold: 0.15 }
      );
      heroObserver.observe(heroEl);
    } else {
      window.addEventListener(
        'scroll',
        () => {
          const heroBottom = heroEl.getBoundingClientRect().bottom;
          syncDockVisibility(heroBottom < 60);
        },
        { passive: true }
      );
    }
  }

  /* ---------------------------------------------------------
     2. Story Switcher ("Giovana em 30 segundos")
     --------------------------------------------------------- */
  const storyTabs = Array.from(document.querySelectorAll('.story-tab'));
  const storySegments = Array.from(document.querySelectorAll('.story-segment'));
  const storyPanel = document.getElementById('story-panel');
  const storyBody = document.getElementById('story-body');
  const storyTag = document.getElementById('story-tag');
  const storyHeadline = document.getElementById('story-headline');
  const storyText = document.getElementById('story-text');
  const storyPoints = document.getElementById('story-points');
  const storyCounterLabel = document.getElementById('story-counter-label');
  const storyStepNum = document.getElementById('story-step-num');
  const storyPrevBtn = document.getElementById('story-prev-btn');
  const storyNextBtn = document.getElementById('story-next-btn');
  const storyNextLabel = document.getElementById('story-next-label');

  let currentStory = 0;

  function renderStory(index) {
    const safeIndex = ((index % STORIES.length) + STORIES.length) % STORIES.length;
    currentStory = safeIndex;
    const item = STORIES[safeIndex];

    storyTabs.forEach((tab, idx) => {
      const selected = idx === safeIndex;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected && storyPanel) {
        storyPanel.setAttribute('aria-labelledby', tab.id);
      }
    });

    storySegments.forEach((seg, idx) => {
      seg.classList.toggle('is-complete', idx < safeIndex);
      seg.classList.toggle('is-active', idx === safeIndex);
    });

    if (storyBody) {
      storyBody.classList.add('is-switching');
    }

    if (storyTag) storyTag.textContent = item.tag;
    if (storyHeadline) storyHeadline.textContent = item.headline;
    if (storyText) storyText.textContent = item.text;
    if (storyCounterLabel) storyCounterLabel.textContent = `Story ${safeIndex + 1} de ${STORIES.length} • Marília Nutri`;
    if (storyStepNum) storyStepNum.textContent = `0${safeIndex + 1} / 0${STORIES.length}`;

    if (storyPoints) {
      storyPoints.innerHTML = '';
      item.points.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        storyPoints.appendChild(li);
      });
    }

    if (storyNextLabel) {
      storyNextLabel.textContent = safeIndex === STORIES.length - 1 ? 'Recomeçar' : 'Próximo';
    }

    window.requestAnimationFrame(() => {
      if (storyBody) {
        storyBody.classList.remove('is-switching');
      }
    });
  }

  storyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.getAttribute('data-story-index'));
      if (!Number.isNaN(idx)) renderStory(idx);
    });
  });

  storySegments.forEach((seg) => {
    seg.addEventListener('click', () => {
      const idx = Number(seg.getAttribute('data-story-index'));
      if (!Number.isNaN(idx)) renderStory(idx);
    });
  });

  if (storyPrevBtn) {
    storyPrevBtn.addEventListener('click', () => renderStory(currentStory - 1));
  }

  if (storyNextBtn) {
    storyNextBtn.addEventListener('click', () => renderStory(currentStory + 1));
  }

  // Swipe horizontal leve no card de stories para mobile
  if (storyPanel) {
    let touchStartX = 0;
    let touchStartY = 0;

    storyPanel.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }
      },
      { passive: true }
    );

    storyPanel.addEventListener(
      'touchend',
      (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          renderStory(dx < 0 ? currentStory + 1 : currentStory - 1);
        }
      },
      { passive: true }
    );
  }

  /* ---------------------------------------------------------
     3. Enquete / Checklist Interativo & Compartilhamento
     --------------------------------------------------------- */
  const pollCheckboxes = Array.from(document.querySelectorAll('.poll-checkbox'));
  const pollStatusEl = document.getElementById('poll-status');
  const generatedMessageEl = document.getElementById('generated-message');
  const pollWhatsappBtn = document.getElementById('poll-whatsapp-btn');
  const pollCopyBtn = document.getElementById('poll-copy-btn');
  const heroShareBtn = document.getElementById('hero-share-btn');
  const dockWhatsappBtn = document.getElementById('dock-whatsapp-btn');
  const dockCopyLinkBtn = document.getElementById('dock-copy-link-btn');

  function formatPortugueseList(items) {
    if (items.length === 0) return '';
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} e ${items[1]}`;
    return `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`;
  }

  function buildSupportMessage(selected) {
    if (selected.length === 0) {
      return `Estou apoiando a Giovana Tezolin para a CIPA+A na Marília Nutri! Segurança, escuta ativa e respeito às pessoas no dia a dia. Conheça as propostas: ${CAMPAIGN_URL}`;
    }
    const listText = formatPortugueseList(selected);
    return `Estou apoiando a Giovana Tezolin para a CIPA+A na Marília Nutri! No meu dia a dia, priorizo: ${listText}. Conheça as propostas: ${CAMPAIGN_URL}`;
  }

  function updatePollState() {
    const selected = pollCheckboxes
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    const message = buildSupportMessage(selected);
    const whatsappHref = `https://wa.me/?text=${encodeURIComponent(message)}`;

    if (generatedMessageEl) {
      generatedMessageEl.textContent = message;
    }

    if (pollStatusEl) {
      if (selected.length === 0) {
        pollStatusEl.textContent = 'Nenhuma prioridade selecionada — usando mensagem padrão de apoio.';
      } else if (selected.length === 1) {
        pollStatusEl.textContent = `1 prioridade selecionada: ${selected[0]}.`;
      } else {
        pollStatusEl.textContent = `${selected.length} prioridades selecionadas: ${formatPortugueseList(selected)}.`;
      }
    }

    if (pollWhatsappBtn) {
      pollWhatsappBtn.setAttribute('href', whatsappHref);
    }

    if (dockWhatsappBtn) {
      dockWhatsappBtn.setAttribute('href', whatsappHref);
    }
  }

  pollCheckboxes.forEach((cb) => {
    cb.addEventListener('change', updatePollState);
  });

  if (pollCopyBtn) {
    pollCopyBtn.addEventListener('click', () => {
      const message = generatedMessageEl ? generatedMessageEl.textContent.trim() : buildSupportMessage([]);
      copyText(message, 'Mensagem de apoio copiada!');
    });
  }

  if (dockCopyLinkBtn) {
    dockCopyLinkBtn.addEventListener('click', () => {
      copyText(CAMPAIGN_URL, 'Link da campanha copiado!');
    });
  }

  if (heroShareBtn) {
    heroShareBtn.addEventListener('click', async () => {
      const shareText = generatedMessageEl ? generatedMessageEl.textContent.trim() : buildSupportMessage([]);
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Giovana Tezolin — Candidata à CIPA+A • Marília Nutri',
            text: shareText,
            url: CAMPAIGN_URL
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
    });
  }

  updatePollState();
})();
