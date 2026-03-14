// Liste de sélecteurs CSS communs pour les paywalls/modales
const annoyingSelectors = [
  '[class*="paywall"]', 
  '[id*="paywall"]', 
  '.sp-message-open', // Souvent utilisé par les gestionnaires de cookies/consentement
  '.modal-backdrop', 
  '.tp-modal',
  '[class*="overlay"]'
];

function cleanPage() {
  // 1. Supprimer les éléments bloquants
  annoyingSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => el.remove());
  });

  // 2. Réactiver le scroll (souvent bloqué par overflow: hidden sur le body)
  document.body.style.overflow = 'auto';
  document.documentElement.style.overflow = 'auto';
  
  // 3. Virer le flou (blur) parfois appliqué au texte
  const blurredElements = document.querySelectorAll('[style*="filter: blur"]');
  blurredElements.forEach(el => el.style.filter = 'none');
}

// Exécuter au chargement et surveiller les changements (si le paywall arrive après)
cleanPage();
const observer = new MutationObserver(cleanPage);
observer.observe(document.body, { childList: true, subtree: true });
