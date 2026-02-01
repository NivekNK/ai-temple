const initGeminiTemple = () => {
    const isSidePanel = window.self !== window.top;
    let isAutomated = false;

    // --- FUNCIÓN: LIMPIEZA DE UI (Solo Sidepanel) ---
    const cleanupSidePanelUI = () => {
        if (!isSidePanel || !isAutomated) return;

        const selectors = [
            '[data-test-id="side-nav-menu-button"]',
            'bard-mode-switcher',
            '[data-test-id="pillbox"]'
        ];

        selectors.forEach(s => {
            const el = document.querySelector(s) as HTMLElement;
            if (el) {
                el.style.display = 'none';
                el.style.pointerEvents = 'none';
            }
        });

        const accountBtn = document.querySelector('[aria-label*="Google Account:" i]') as HTMLElement;
        if (accountBtn) {
            const googleBar = accountBtn.closest('#gb, .gb_Ha') as HTMLElement;
            if (googleBar) googleBar.style.display = 'none';
        }
    };

    // --- FUNCIÓN: BOTÓN DE SCROLL (Solo Web Oficial) ---
    const injectScrollButton = () => {
        if (isSidePanel) return; // NO inyectar si es el sidepanel
        if (document.getElementById('temple-scroll-btn')) return;

        const btn = document.createElement('button');
        btn.id = 'temple-scroll-btn';
        btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"/></svg>`;

        Object.assign(btn.style, {
            position: 'fixed', bottom: '30px', right: '30px', width: '50px', height: '50px',
            borderRadius: '50%', backgroundColor: '#1E1E1E', color: '#E3E3E3',
            border: '1px solid #444746', cursor: 'pointer', zIndex: '9999',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            boxShadow: '0 4px 10px rgba(0,0,0,0.5)', transition: 'all 0.2s ease'
        });

        btn.onmouseover = () => btn.style.backgroundColor = '#333333';
        btn.onmouseout = () => btn.style.backgroundColor = '#1E1E1E';

        btn.onclick = () => {
            const container = document.querySelector('[data-test-id="chat-history-container"]');
            if (container) container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
        };
        document.body.appendChild(btn);
    };

    // --- EJECUCIÓN SEGÚN ENTORNO ---

    if (!isSidePanel) {
        // MODO WEB OFICIAL: Solo botón de scroll
        const scrollObserver = new MutationObserver(() => injectScrollButton());
        scrollObserver.observe(document.body, { childList: true, subtree: true });
        injectScrollButton();
    }
    else {
        // MODO SIDEPANEL: Automatización + Limpieza
        const automationObserver = new MutationObserver((_, obs) => {
            const menuBtn = document.querySelector('[data-test-id="side-nav-menu-button"]') as HTMLElement;
            const tempChatBtn = document.querySelector('[data-test-id="temp-chat-button"]') as HTMLElement;

            if (menuBtn && menuBtn.getAttribute('aria-expanded') !== 'true') {
                menuBtn.click();
            }

            if (tempChatBtn) {
                tempChatBtn.click();
                obs.disconnect();

                setTimeout(() => {
                    isAutomated = true;
                    cleanupSidePanelUI();
                    chrome.runtime.sendMessage({ action: "AUTOMATION_DONE" });
                }, 400);
            }
        });

        automationObserver.observe(document.body, { childList: true, subtree: true });

        // Re-limpiar si Gemini intenta regenerar elementos
        const reCleanupObserver = new MutationObserver(() => cleanupSidePanelUI());
        reCleanupObserver.observe(document.body, { childList: true, subtree: true });
    }
};

initGeminiTemple();
