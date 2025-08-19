
// Register the service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}

// Handle Add to Home Screen prompt
let deferredPrompt;
const a2hsBtn = document.getElementById('a2hs');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (a2hsBtn) a2hsBtn.style.display = 'inline-block';
});

if (a2hsBtn) {
  a2hsBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    a2hsBtn.style.display = 'none';
  });
}
