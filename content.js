(() => {
  const ORIGINAL_WORD = 'example';
  const REPLACEMENT_WORD = 'test';

  const excludedTags = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME', 'OBJECT']);
  
  function replaceText(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue;
      if (text && text.toLowerCase().includes(ORIGINAL_WORD.toLowerCase())) {
        const regex = new RegExp(ORIGINAL_WORD, 'gi');
        const newText = text.replace(regex, (match) => {
          if (match === ORIGINAL_WORD) {
            return REPLACEMENT_WORD;
          } else if (match === ORIGINAL_WORD.charAt(0).toUpperCase() + ORIGINAL_WORD.slice(1)) {
            return REPLACEMENT_WORD.charAt(0).toUpperCase() + REPLACEMENT_WORD.slice(1);
          } else if (match === ORIGINAL_WORD.toUpperCase()) {
            return REPLACEMENT_WORD.toUpperCase();
          }
          return REPLACEMENT_WORD;
        });
        
        if (newText !== text) {
          node.nodeValue = newText;
        }
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (excludedTags.has(node.tagName)) {
        return;
      }
      
      if (node.isContentEditable) {
        return;
      }

      for (let i = 0; i < node.childNodes.length; i++) {
        replaceText(node.childNodes[i]);
      }
    }
  }

  function observeDOM() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
            replaceText(node);
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.body) {
    replaceText(document.body);
    observeDOM();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      replaceText(document.body);
      observeDOM();
    });
  }
})();
