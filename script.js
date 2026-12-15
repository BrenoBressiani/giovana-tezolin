(() => {
  'use strict';

  const CAMPAIGN_URL = 'https://brenobressiani.github.io/giovana-tezolin3/';

  const TOPICS = [
    {
      headline: 'Presença ativa no Setor Qualidade',
      type: 'simple',
      items: [
        'Estudante de Agronomia na rotina da Marília Nutri.',
        'Olhar atento aos detalhes de quem trabalha todo dia.',
        'Disposição real para ouvir todos os turnos com respeito.'
      ]
    },
    {
      headline: 'Atenção prática em cada rotina',
      type: 'proposals',
      items: [
        {
          title: 'EPIs com mais conforto',
          text: 'Ouvir quem usa protetores, luvas e respiradores no turno para agilizar trocas.'
        },
        {
          title: 'Máquinas, ruído e calor',
          text: 'Acompanhar proteções, ventilação e pontos críticos na rotina de trabalho.'
        },
        {
          title: 'Circulação, piso e iluminação',
          text: 'Reforçar sinalização, espelhos e iluminação para evitar quedas e acidentes.'
        },
        {
          title: 'Ergonomia e rotas seguras',
          text: 'Conferir posturas, manter extintores e saídas livres, com diálogo aberto e respeitoso.'
        }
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
    }, 2600);
  }

  /* ---------------------------------------------------------
     Copy link helper
     --------------------------------------------------------- */
  async function copyCampaignLink() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CAMPAIGN_URL);
        showToast('Link copiado!');
        return;
      }
    } catch (_err) {
      // fallback below
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = CAMPAIGN_URL;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_err) {
      ok = false;
    }
    document.body.removeChild(tempInput);
    showToast(ok ? 'Link copiado!' : 'Copie o endereço da barra do navegador.');
  }

  /* ---------------------------------------------------------
     1. 2 Abas Clicáveis ("Quem sou" · "Propostas")
     --------------------------------------------------------- */
  const topicTabs = Array.from(document.querySelectorAll('.topic-tab'));
  const topicPanel = document.getElementById('topic-panel');
  const topicHeadline = document.getElementById('topic-headline');
  const topicPoints = document.getElementById('topic-points');

  function selectTopic(index, focusTab = false) {
    const safeIndex = Math.max(0, Math.min(TOPICS.length - 1, index));
    const item = TOPICS[safeIndex];

    topicTabs.forEach((tab, idx) => {
      const active = idx === safeIndex;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
      if (active && topicPanel) {
        topicPanel.setAttribute('aria-labelledby', tab.id);
        if (focusTab) tab.focus();
      }
    });

    if (topicPanel) {
      topicPanel.classList.add('is-switching');
    }

    if (topicHeadline) {
      topicHeadline.textContent = item.headline;
    }

    if (topicPoints) {
      topicPoints.innerHTML = '';
      topicPoints.classList.toggle('topic-points--proposals', item.type === 'proposals');

      item.items.forEach((entry) => {
        const li = document.createElement('li');
        if (typeof entry === 'string') {
          li.textContent = entry;
        } else {
          li.className = 'topic-proposal-item';
          const titleEl = document.createElement('span');
          titleEl.className = 'topic-proposal-title';
          titleEl.textContent = entry.title;

          const textEl = document.createElement('span');
          textEl.className = 'topic-proposal-text';
          textEl.textContent = entry.text;

          li.appendChild(titleEl);
          li.appendChild(textEl);
        }
        topicPoints.appendChild(li);
      });
    }

    window.requestAnimationFrame(() => {
      if (topicPanel) {
        topicPanel.classList.remove('is-switching');
      }
    });
  }

  topicTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      const targetIdx = Number(tab.getAttribute('data-topic-index'));
      if (!Number.isNaN(targetIdx)) {
        selectTopic(targetIdx);
      }
    });

    tab.addEventListener('keydown', (event) => {
      let nextIdx = null;
      if (event.key === 'ArrowRight') nextIdx = (idx + 1) % topicTabs.length;
      if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + topicTabs.length) % topicTabs.length;
      if (event.key === 'Home') nextIdx = 0;
      if (event.key === 'End') nextIdx = topicTabs.length - 1;

      if (nextIdx !== null) {
        event.preventDefault();
        selectTopic(nextIdx, true);
      }
    });
  });

  /* ---------------------------------------------------------
     2. Atalhos do Hero ("Propostas" / "Ver propostas")
     --------------------------------------------------------- */
  const proposalTriggers = Array.from(document.querySelectorAll('[data-open-proposals]'));
  const conhecaSection = document.getElementById('conheca');

  proposalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      selectTopic(1);
      if (conhecaSection) {
        conhecaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------------------------------------------------------
     3. Copiar Link & Botão Flutuante WhatsApp
     --------------------------------------------------------- */
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const floatingWhatsappBtn = document.getElementById('floating-whatsapp-btn');

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', copyCampaignLink);
  }

  /* ---------------------------------------------------------
     4. Botão flutuante discreto: oculto no Hero e no Fechamento
     --------------------------------------------------------- */
  const heroEl = document.getElementById('hero');
  const closingEl = document.getElementById('apoiar');

  if (heroEl && floatingWhatsappBtn) {
    let heroVisible = true;
    let closingVisible = false;

    const syncFloatingVisibility = () => {
      const shouldShow = !heroVisible && !closingVisible && window.scrollY > 40;
      floatingWhatsappBtn.classList.toggle('is-visible', shouldShow);
      floatingWhatsappBtn.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
      floatingWhatsappBtn.setAttribute('tabindex', shouldShow ? '0' : '-1');
    };

    syncFloatingVisibility();

    if ('IntersectionObserver' in window) {
      const visibilityObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === heroEl) {
              heroVisible = entry.isIntersecting;
            } else if (entry.target === closingEl) {
              closingVisible = entry.isIntersecting;
            }
          });
          syncFloatingVisibility();
        },
        { threshold: 0.08 }
      );

      visibilityObserver.observe(heroEl);
      if (closingEl) visibilityObserver.observe(closingEl);
    } else {
      window.addEventListener(
        'scroll',
        () => {
          heroVisible = heroEl.getBoundingClientRect().bottom > 20;
          closingVisible = closingEl
            ? closingEl.getBoundingClientRect().top < window.innerHeight
            : false;
          syncFloatingVisibility();
        },
        { passive: true }
      );
    }
  }
})();
