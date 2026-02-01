const iframe = document.getElementById('gemini-frame') as HTMLIFrameElement;
const loadingScreen = document.getElementById('loading-screen') as HTMLDivElement;

let isReady = false;

chrome.runtime.onMessage.addListener((message) => {
    if (message.action === "AUTOMATION_DONE") {
        isReady = true;
        if (document.visibilityState === 'visible') hideLoadingUI();
    }
});

const hideLoadingUI = () => {
    iframe.classList.add('loaded');
    loadingScreen.classList.add('hidden');
    setTimeout(() => { 
        if (loadingScreen.classList.contains('hidden')) loadingScreen.style.display = 'none'; 
    }, 500);
};

const showLoadingUI = () => {
    isReady = false;
    loadingScreen.style.display = 'flex';
    loadingScreen.classList.remove('hidden');
    iframe.classList.remove('loaded');
};

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        if (isReady) hideLoadingUI();
    } else {
        // Al cerrar se recarga para tener la sesión lista "en caliente"
        showLoadingUI();
        iframe.src = "https://gemini.google.com/app";
    }
});

// Carga inicial
iframe.src = "https://gemini.google.com/app";
