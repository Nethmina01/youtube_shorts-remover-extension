// content.js - safe, conservative shorts remover (no refresh loops)

(function () {
  const SHORTS_SUBSTR = "/shorts/";
  const SHORTS_CONTAINER_SELECTORS = [
    'ytd-reel-shelf-renderer',
    'yt-reel-shelf-renderer',
    'ytd-rich-item-renderer'
  ];
  const PROCESSED_ATTR = 'data-shorts-processed';

  function isElement(node) {
    return node && node.nodeType === 1;
  }

  function markProcessed(el) {
    try { if (isElement(el)) el.setAttribute(PROCESSED_ATTR, 'true'); } catch(_) {}
  }

  function isProcessed(el) {
    try { return isElement(el) && el.getAttribute(PROCESSED_ATTR) === 'true'; } catch(_) { return false; }
  }

  function hideElement(el) {
    if (!isElement(el) || isProcessed(el)) return;
    try {
      // Hide only the element itself (avoid touching large containers).
      // Using display:none on the anchor or known shorts container is acceptable.
      el.style.setProperty('display', 'none', 'important');
      markProcessed(el);
    } catch (e) {
      console.warn('ShortsRemover: hideElement error', e);
    }
  }

  function findNearestShortsContainer(startEl) {
    let el = startEl;
    for (let i = 0; i < 8 && el && el.parentElement; i++) {
      if (el.matches) {
        for (const sel of SHORTS_CONTAINER_SELECTORS) {
          try {
            if (el.matches(sel)) return el;
          } catch (ignored) {}
        }
      }
      el = el.parentElement;
    }
    return null;
  }

  // Process a single anchor element that links to /shorts/
  function processAnchor(a) {
    if (!isElement(a) || isProcessed(a)) return;
    const href = a.getAttribute('href') || '';
    if (!href.includes(SHORTS_SUBSTR)) {
      markProcessed(a);
      return;
    }

    // If it's inside a known shorts-only container, hide that container (safe).
    const shortsContainer = findNearestShortsContainer(a);
    if (shortsContainer && !isProcessed(shortsContainer)) {
      hideElement(shortsContainer);
      markProcessed(a);
      return;
    }

    // Otherwise, hide ONLY the anchor element itself (do not hide parent tiles).
    hideElement(a);
  }

  // Initial sweep: find all anchors linking to /shorts/ that are unprocessed
  function initialSweep() {
    try {
      const anchors = Array.from(document.querySelectorAll('a[href*="/shorts/"]'));
      anchors.forEach(a => processAnchor(a));
    } catch (e) {
      console.warn('ShortsRemover: initialSweep error', e);
    }
  }

  // Hide known container nodes that match shorts container selectors (if not already processed)
  function hideKnownShortsNodes() {
    try {
      for (const sel of SHORTS_CONTAINER_SELECTORS) {
        const nodes = Array.from(document.querySelectorAll(sel));
        nodes.forEach(n => {
          if (!isProcessed(n)) hideElement(n);
        });
      }
    } catch (e) {
      console.warn('ShortsRemover: hideKnownShortsNodes error', e);
    }
  }

  function runAllOnce() {
    // run conservative routines
    initialSweep();
    hideKnownShortsNodes();
  }

  // MutationObserver: only look inside added nodes and process unprocessed anchors there.
  const observer = new MutationObserver((mutations) => {
    // collect candidate anchors in added nodes (only those not processed)
    const toProcess = [];
    for (const m of mutations) {
      if (!m.addedNodes || m.addedNodes.length === 0) continue;
      for (const n of Array.from(m.addedNodes)) {
        if (!isElement(n)) continue;
        // If the added node itself is an anchor to shorts, handle it
        if (n.matches && n.matches('a[href*="/shorts/"]') && !isProcessed(n)) {
          toProcess.push(n);
          continue;
        }
        // Otherwise, search inside the added subtree for unprocessed anchors
        try {
          const anchors = n.querySelectorAll && n.querySelectorAll('a[href*="/shorts/"]:not([' + PROCESSED_ATTR + '])');
          if (anchors && anchors.length) {
            for (const a of anchors) toProcess.push(a);
          }
        } catch (e) {
          // ignore selector exceptions
        }
      }
    }

    if (toProcess.length === 0) return;

    // Debounce quick bursts: small delay and then process collected anchors
    if (observer._timer) clearTimeout(observer._timer);
    observer._timer = setTimeout(() => {
      for (const a of toProcess) {
        try { processAnchor(a); } catch (e) { /* swallow */ }
      }
    }, 150);
  });

  function startObserver() {
    try {
      observer.observe(document.documentElement || document.body, {
        childList: true,
        subtree: true
      });
    } catch (e) {
      console.warn('ShortsRemover: observer failed to start', e);
    }
  }

  // Start: run once, then observe
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      runAllOnce();
      setTimeout(runAllOnce, 900);
      startObserver();
    }, { once: true });
  } else {
    runAllOnce();
    setTimeout(runAllOnce, 900);
    startObserver();
  }

  // mark document to indicate extension active
  try { document.documentElement.classList.add('shorts-remover-active'); } catch (e) {}
})();
