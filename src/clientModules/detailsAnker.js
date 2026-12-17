// Öffnet eine Aufklapp-Box (<details id="…">), wenn die Adresse auf sie verweist, z. B. /faq#was-ist-…
export function onRouteDidUpdate({location}) {
  if (!location.hash) return;
  const id = decodeURIComponent(location.hash.slice(1));
  // Kurz warten, bis die Seite gezeichnet ist
  window.setTimeout(() => {
    const el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS' && !el.open) {
      const summary = el.querySelector('summary');
      if (summary) summary.click();
      el.scrollIntoView({block: 'start'});
    }
  }, 50);
}
