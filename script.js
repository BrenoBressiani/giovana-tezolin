(() => {
  'use strict';

  const CAMPAIGN_URL = 'https://brenobressiani.github.io/giovana-tezolin3/';
  const SHARE_TITLE = 'Giovana Tezolin — Candidata à CIPA • Marília Nutri';
  const SHARE_TEXT =
    'Vote Giovana Tezolin — CIPA Marília Nutri! Setor Qualidade. Todos têm voz — basta alguém para ouvi-las!';

  const TOPICS = [
    {
      headline: 'Presença ativa no Setor Qualidade',
      points: [
        'Estudante de Agronomia na rotina da Marília Nutri.',
        'Olhar atento aos detalhes de quem trabalha todo dia.',
        'Disposição real para ouvir todos os turnos com respeito.'
      ]
    },
    {
      headline: 'Prevenção prática sem complicação',
      points: [
        'Canal aberto de escuta para dúvidas e alertas.',
        'Atenção constante à sinalização, postura e EPIs.',
        'Retorno claro sobre cada solicitação encaminhada.'
      ]
    },
    {
      headline: 'Todos têm voz na rotina da empresa',
      points: [
        'Ponte direta entre as equipes e as ações preventivas.',
        'Prevenção de acidentes e combate firme ao assédio.',
        'Acompanhamento de perto até a solução acontecer.'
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
     Share helper (Web Share API with WhatsApp fallback)
     --------------------------------------------------------- */
  async function shareCampaign() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: SHARE_TITLE,
          text: SHARE_TEXT,
          url: CAMPAIGN_URL
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const fullMessage = `${SHARE_TEXT} ${CAMPAIGN_URL}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(fullMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  /* ---------------------------------------------------------
     1. 3 Cards Clicáveis ("Quem sou" · "Propostas" · "Na CIPA")
     --------------------------------------------------------- */
  const topicTabs = Array.from(document.querySelectorAll('.topic-tab'));
  const topicPanel = document.getElementById('topic-panel');
  const topicHeadline = document.getElementById('topic-headline');
  const topicPoints = document.getElementById('topic-points');

  function selectTopic(index) {
    const safeIndex = Math.max(0, Math.min(TOPICS.length - 1, index));
    const item = TOPICS[safeIndex];

    topicTabs.forEach((tab, idx) => {
      const active = idx === safeIndex;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active && topicPanel) {
        topicPanel.setAttribute('aria-labelledby', tab.id);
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
      item.points.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        topicPoints.appendChild(li);
      });
    }

    window.requestAnimationFrame(() => {
      if (topicPanel) {
        topicPanel.classList.remove('is-switching');
      }
    });
  }

  topicTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.getAttribute('data-topic-index'));
      if (!Number.isNaN(idx)) {
        selectTopic(idx);
      }
    });
  });

  /* ---------------------------------------------------------
     2. Compartilhar no WhatsApp & Copiar Link
     --------------------------------------------------------- */
  const shareWhatsappBtn = document.getElementById('share-whatsapp-btn');
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const floatingWhatsappBtn = document.getElementById('floating-whatsapp-btn');

  if (shareWhatsappBtn) {
    shareWhatsappBtn.addEventListener('click', shareCampaign);
  }

  if (floatingWhatsappBtn) {
    floatingWhatsappBtn.addEventListener('click', shareCampaign);
  }

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', copyCampaignLink);
  }

  /* ---------------------------------------------------------
     3. Botão flutuante discreto após rolar além do hero
     --------------------------------------------------------- */
  const heroEl = document.querySelector('.hero');

  if (heroEl && floatingWhatsappBtn) {
    const setFloatingVisible = (visible) => {
      floatingWhatsappBtn.classList.toggle('is-visible', visible);
      floatingWhatsappBtn.setAttribute('aria-hidden', visible ? 'false' : 'true');
    };

    setFloatingVisible(false);

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            setFloatingVisible(!entry.isIntersecting && window.scrollY > 40);
          });
        },
        { threshold: 0.08 }
      );
      heroObserver.observe(heroEl);
    } else {
      window.addEventListener(
        'scroll',
        () => {
          setFloatingVisible(heroEl.getBoundingClientRect().bottom < 20);
        },
        { passive: true }
      );
    }
  }
})();
