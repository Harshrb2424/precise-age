(function() {
  // Find all elements configured as precise-age-widget or having data-widget
  const widgets = document.querySelectorAll('.precise-age-widget, [data-widget]');
  
  widgets.forEach(widget => {
    // Avoid double initialization
    if (widget.dataset.initialized) return;
    widget.dataset.initialized = "true";

    const dob = widget.getAttribute('data-birth') || '2004-05-11';
    const theme = widget.getAttribute('data-theme') || 'dark';
    const color = widget.getAttribute('data-color') || '#22c55e';
    const type = widget.getAttribute('data-type') || widget.getAttribute('data-widget') || 'age';
    const title = widget.getAttribute('data-title') || '';

    // Determine absolute origin of this script
    let origin = window.location.origin;
    const scriptEl = document.currentScript;
    if (scriptEl && scriptEl.src) {
      try {
        const urlObj = new URL(scriptEl.src);
        origin = urlObj.origin;
      } catch (e) {
        // Fallback
      }
    }

    // Map legacy widget names to new types
    let mappedType = type;
    if (type === 'precise-age') mappedType = 'age';

    const titleParam = title ? `&title=${encodeURIComponent(title)}` : '';
    const iframeUrl = `${origin}/widget?type=${mappedType}&dob=${dob}&theme=${theme}&color=${encodeURIComponent(color)}${titleParam}`;

    const iframe = document.createElement('iframe');
    iframe.src = iframeUrl;
    iframe.style.width = '100%';
    iframe.style.height = '220px';
    iframe.style.border = 'none';
    iframe.style.borderRadius = '16px';
    iframe.style.overflow = 'hidden';
    iframe.setAttribute('scrolling', 'no');
    iframe.setAttribute('title', 'Precise Age Widget');

    // Clear content and append iframe
    widget.innerHTML = '';
    widget.appendChild(iframe);
  });
})();
