(() => {
  'use strict';

  const CAMPAIGN_URL = 'https://brenobressiani.github.io/giovana-tezolin3/';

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
     1. Copiar Link
     --------------------------------------------------------- */
  const copyLinkBtn = document.getElementById('copy-link-btn');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', copyCampaignLink);
  }

  /* ---------------------------------------------------------
     2. Botão flutuante discreto: oculto no Hero e no Fechamento
     --------------------------------------------------------- */
  const floatingWhatsappBtn = document.getElementById('floating-whatsapp-btn');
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
