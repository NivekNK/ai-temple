const iframe = document.getElementById('gemini-frame') as HTMLIFrameElement;
const loadingScreen = document.getElementById('loading-screen') as HTMLDivElement;

chrome.runtime.onMessage.addListener((message) => {
    if (message.action === "AUTOMATION_DONE") {
        iframe.classList.add('loaded');
        loadingScreen.classList.add('hidden');
        setTimeout(() => loadingScreen.style.display = 'none', 500);
    }
});

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        loadingScreen.style.display = 'flex';
        loadingScreen.classList.remove('hidden');
        iframe.classList.remove('loaded');
        iframe.src = "https://gemini.google.com/app";
    } else {
        iframe.src = "about:blank";
    }
});
