const initGeminiTemple = () => {
    // Detectamos si estamos dentro del iframe del sidepanel o en la pestaña principal
    const isSidePanel = window.self !== window.top;

    // --- FUNCIÓN: BOTÓN DE SCROLL (Para todos los casos) ---
    const injectScrollButton = () => {
        if (document.getElementById('temple-scroll-btn')) return;

        const btn = document.createElement('button');
        btn.id = 'temple-scroll-btn';
        btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"/></svg>`;

        // Estilos para que encaje con la estética de Gemini
        Object.assign(btn.style, {
            position: 'fixed',
            bottom: '100px',
            right: '25px',
            width: '45px',
            height: '45px',
            borderRadius: '12px',
            backgroundColor: '#1E1E1E',
            color: '#E3E3E3',
            border: '1px solid #444746',
            cursor: 'pointer',
            zIndex: '9999',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
            transition: 'all 0.2s ease'
        });

        btn.onmouseover = () => btn.style.backgroundColor = '#2D2D2D';
        btn.onmouseout = () => btn.style.backgroundColor = '#1E1E1E';

        btn.onclick = () => {
            const historyContainer = document.querySelector('[data-test-id="chat-history-container"]');
            if (historyContainer) {
                historyContainer.scrollTo({
                    top: historyContainer.scrollHeight,
                    behavior: 'smooth'
                });
            }
        };

        document.body.appendChild(btn);
    };

    // --- FUNCIÓN: LIMPIEZA DE UI (Solo Sidepanel) ---
    const cleanupSidePanelUI = () => {
        const standardSelectors = [
            '[data-test-id="side-nav-menu-button"]',
            'bard-mode-switcher',
            '[data-test-id="pillbox"]'
        ];
        standardSelectors.forEach(s => {
            const el = document.querySelector(s) as HTMLElement;
            if (el) el.style.display = 'none';
        });

        const accountBtn = document.querySelector('[aria-label*="Google Account:" i]') as HTMLElement;
        if (accountBtn) {
            const googleBar = accountBtn.closest('#gb, .gb_Ha') as HTMLElement;
            if (googleBar) googleBar.style.display = 'none';
        }
    };

    // --- LÓGICA DE EJECUCIÓN ---

    // Siempre intentamos poner el botón de scroll (con un observer por si el body cambia)
    const scrollObserver = new MutationObserver(() => injectScrollButton());
    scrollObserver.observe(document.body, { childList: true, subtree: true });
    injectScrollButton(); // Llamada inicial

    // Si es el sidepanel, ejecutamos la automatización agresiva
    if (isSidePanel) {
        console.log("🤖 AI Temple: Modo Sidepanel detectado.");
        const automationObserver = new MutationObserver((_, obs) => {
            const menuBtn = document.querySelector('[data-test-id="side-nav-menu-button"]') as HTMLElement;
            const tempChatBtn = document.querySelector('[data-test-id="temp-chat-button"]') as HTMLElement;

            if (menuBtn && menuBtn.getAttribute('aria-expanded') !== 'true') {
                menuBtn.click();
            }

            if (tempChatBtn) {
                tempChatBtn.click();
                setTimeout(() => {
                    cleanupSidePanelUI();
                    chrome.runtime.sendMessage({ action: "AUTOMATION_DONE" });
                }, 150);
                obs.disconnect();
            }
        });
        automationObserver.observe(document.body, { childList: true, subtree: true });
    }
};

initGeminiTemple();
